import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { SKILLS } from '../lib/index.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

const SKILL_FILES = [
  'alibaba-java-standards.md',
  'spring-boot-engineering.md',
  'python-engineering.md',
  'f2e-spec.md',
  'vue3-engineering.md',
  'wechat-miniprogram-engineering.md',
  'wxa-skills-generate.md',
  'wxa-skills-validate.md',
  'frontend-design-craft.md',
  'huashu-design.md',
  'kubai-icons.md',
  'software-engineering-process.md',
  'engineering-discipline.md',
  'ponytail.md',
  'software-architecture.md',
  'agentic-engineering.md',
  'security-assistant.md',
  'fullstack-monolith-dev.md',
  'fullstack-monolith-debug.md',
  'fullstack-microservice-dev.md',
  'fullstack-microservice-debug.md',
];

const JAVA_SECTIONS = [
  '00-index.md',
  '01a-naming.md',
  '01b-constants-format.md',
  '01c-oop.md',
  '01d-datetime.md',
  '01e-collections.md',
  '01f-concurrency.md',
  '01g-control-statements.md',
  '01h-comments-frontend-other.md',
  '02-exception-logging.md',
  '03-unit-testing.md',
  '04-security-standards.md',
  '05-mysql-database.md',
  '06-project-structure.md',
  '07-design-standards.md',
  '08-appendix.md',
  '09-modern-java.md',
  'project-template.md',
];

function read(path) {
  return readFileSync(join(ROOT, path), 'utf8');
}

test('package metadata advertises the scanner and Node 20+', () => {
  assert.equal(pkg.version, '0.20.1');
  assert.equal(pkg.bin['dsh-agent-prompts-scan'], './resources/scan-redlines.mjs');
  assert.equal(pkg.bin['dsh-agent-prompts-design'], './resources/frontend-design/check-design.mjs');
  assert.equal(pkg.exports['./scan'], './resources/scan-redlines.mjs');
  assert.equal(pkg.exports['./design-check'], './resources/frontend-design/check-design.mjs');
  assert.match(pkg.engines.node, />=20/);
  assert.ok(pkg.files.includes('resources'));
  assert.ok(pkg.files.includes('skills'));
  assert.match(pkg.scripts.verify, /npm run check/);
});

test('plugin icon is a self-contained 36x36 SVG exposed in the manifest', () => {
  assert.equal(pkg.icon, './icon.svg');
  assert.equal(pkg.exports['./icon'], './icon.svg');
  assert.ok(pkg.files.includes('icon.svg'));
  const iconPath = join(ROOT, 'icon.svg');
  assert.ok(existsSync(iconPath), 'icon.svg missing');
  assert.ok(statSync(iconPath).size <= 256 * 1024, 'icon.svg exceeds 256 KiB');
  const icon = read('icon.svg');
  assert.match(icon, /<svg[^>]*width="36"[^>]*height="36"[^>]*viewBox="0 0 36 36"/);
  assert.match(icon, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(icon, /<linearGradient /);
  assert.doesNotMatch(icon, /<script|<style|<image|<foreignObject|<text\b|\son[a-z]+\s*=/i);
  const ids = [...icon.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'icon gradient ids must be unique');
});

test('README carries the dsh-plugin.org listing badge', () => {
  for (const file of ['README.md', 'README.en.md']) {
    const text = read(file);
    assert.ok(text.includes('[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/lw24-1936/dsh-agent-prompts)'), `${file} missing dsh-plugin listing badge`);
  }
});

test('all twenty-one skills exist, are unique, and fit the catalog description cap', () => {
  const names = new Set();
  for (const file of SKILL_FILES) {
    const path = join(ROOT, 'skills', file);
    assert.ok(existsSync(path), `${file} missing`);
    const content = readFileSync(path, 'utf8');
    assert.ok(content.length > 1000, `${file} too short`);
    const match = content.match(/^# (.+)$/m);
    assert.ok(match, `${file} missing heading`);
    assert.ok(!names.has(file), `duplicate skill file ${file}`);
    names.add(file);
  }
  assert.equal(SKILL_FILES.length, 21);
});

test('catalog descriptions are unique, version-agnostic, and under 500 chars', () => {
  const names = new Set();
  for (const spec of SKILLS) {
    assert.ok(spec.description.length <= 500, `${spec.name} description is ${spec.description.length} chars`);
    assert.ok(spec.description.length > 80, `${spec.name} description too short`);
    assert.ok(!names.has(spec.name), `duplicate skill name ${spec.name}`);
    names.add(spec.name);
    assert.doesNotMatch(spec.description, /Spring Boot 3|JDK 21|MySQL 8|3\.5|2025\.0/, `${spec.name} description pins a version`);
  }
});

test('java chapter is split and no stale monolith reference remains', () => {
  for (const file of JAVA_SECTIONS) {
    assert.ok(existsSync(join(ROOT, 'resources', 'alibaba-java', file)), `alibaba-java/${file} missing`);
  }
  assert.ok(!existsSync(join(ROOT, 'resources', 'alibaba-java', '01-coding-standards.md')));
  for (const file of SKILL_FILES) {
    const content = read(join('skills', file));
    assert.ok(!content.includes('01-coding-standards.md'), `${file} still references old monolith`);
  }
  const index = read('resources/alibaba-java/00-index.md');
  for (const file of JAVA_SECTIONS) {
    if (file === 'project-template.md' || file === '00-index.md') continue;
    assert.ok(index.includes(`\`${file}\``), `00-index.md missing ${file}`);
  }
});

test('resource references in skill bodies resolve', () => {
  const known = new Set([
    ...JAVA_SECTIONS.map((file) => `alibaba-java/${file}`),
    'f2e-spec/original.md',
    'f2e-spec/toolchain.md',
    'reference/fullstack-single.original.md',
    'reference/fullstack-microservice.original.md',
    'examples/README.md',
    'examples/java-threadpool.md',
    'examples/java-datetime.md',
    'examples/java-sql.md',
    'examples/java-empty-catch.md',
    'examples/vue-key.md',
    'examples/vue-sfc-order.md',
    'examples/xss.md',
    'AGENTS.snippet.md',
    'templates/PROCESS.md',
    'templates/REQUIREMENTS.md',
    'templates/DESIGN.md',
    'templates/REVIEW.md',
    'templates/DELIVERY.md',
    'spring-boot/README.md',
    'spring-boot/api-and-service.md',
    'spring-boot/testing-and-modulith.md',
    'spring-boot/security.md',
    'spring-boot/quality-and-local.md',
    'spring-boot/anti-patterns.md',
    'vue3/README.md',
    'vue3/core.md',
    'vue3/component-patterns.md',
    'vue3/ecosystem.md',
    'vue3/debugging.md',
    'vue3/anti-patterns.md',
    'frontend-design/README.md',
    'frontend-design/workflow.md',
    'frontend-design/design-intelligence.md',
    'frontend-design/polish-and-review.md',
    'frontend-design/toolbox.md',
    'frontend-design/layout-recipes.md',
    'frontend-design/color-and-type.md',
    'frontend-design/asset-sources.md',
    'frontend-design/component-sources.md',
    'frontend-design/motion-and-effects.md',
    'frontend-design/SOURCES.md',
    'frontend-design/brief-and-direction.md',
    'frontend-design/visual-review.md',
    'frontend-design/browser-check.md',
    'frontend-design/check-design.mjs',
    'frontend-design/anti-slop.md',
    'frontend-design/patterns.md',
    'python/README.md',
    'python/project-layout.md',
    'python/typing-and-style.md',
    'python/testing-and-quality.md',
    'python/web-cli-data.md',
    'python/security-and-ops.md',
    'python/anti-patterns.md',
    'python/SOURCES.md',
    'wechat-miniprogram/README.md',
    'wechat-miniprogram/workflow.md',
    'wechat-miniprogram/framework.md',
    'wechat-miniprogram/mobile-standards.md',
    'wechat-miniprogram/quality-and-release.md',
    'wechat-miniprogram/anti-patterns.md',
    'wechat-miniprogram/SOURCES.md',
    'engineering/README.md',
    'engineering/evidence-and-review.md',
    'engineering/delivery.md',
    'engineering/simplify.md',
    'engineering/grilling-and-domain.md',
    'engineering/spec-and-tickets.md',
    'engineering/tdd-and-debugging.md',
    'engineering/code-review-and-pr.md',
    'engineering/implementation-handoff-research.md',
    'engineering/writing-for-agents.md',
    'engineering/anti-patterns.md',
    'engineering/SOURCES.md',
    'architecture/README.md',
    'architecture/requirements-and-boundaries.md',
    'architecture/api-data-reliability.md',
    'architecture/security-and-delivery.md',
    'architecture/anti-patterns.md',
    'architecture/SOURCES.md',
    'agentic-engineering/README.md',
    'agentic-engineering/context-and-memory.md',
    'agentic-engineering/skills-and-commands.md',
    'agentic-engineering/subagents-and-orchestration.md',
    'agentic-engineering/tools-mcp-and-security.md',
    'agentic-engineering/workflow-and-verification.md',
    'agentic-engineering/anti-patterns.md',
    'agentic-engineering/SOURCES.md',
    'security-assistant/README.md',
    'security-assistant/trivy-workflows.md',
    'security-assistant/triage-and-remediation.md',
    'security-assistant/ci-and-supply-chain.md',
    'security-assistant/anti-patterns.md',
    'security-assistant/SOURCES.md',
    'wechat-ai-mode/README.md',
    'wechat-ai-mode/SOURCES.md',
    'wechat-ai-mode/official/LICENSE',
    'wechat-ai-mode/official/wxa-skills-generate/',
    'wechat-ai-mode/official/wxa-skills-generate/SKILL.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/ANALYSIS_PATTERNS.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/ATOMIC_COMPONENT_CSS.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/ATOMIC_COMPONENT_DESIGN.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/AUTH_MIGRATION.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/CODE_TEMPLATES.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/COMPONENT_TEMPLATES.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/HALF_SCREEN.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/JSAPI_WHITELIST.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/RUNTIME_PROBE.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/STYLE_MIGRATION.md',
    'wechat-ai-mode/official/wxa-skills-generate/references/SUBAGENT_PROTOCOL.md',
    'wechat-ai-mode/official/wxa-skills-generate/scripts/probe.mjs',
    'wechat-ai-mode/official/wxa-skills-generate/scripts/probe-lib.mjs',
    'wechat-ai-mode/official/wxa-skills-validate/',
    'wechat-ai-mode/official/wxa-skills-validate/SKILL.md',
    'wechat-ai-mode/official/wxa-skills-validate/references/CLI_AGENT_REFERENCE.md',
    'wechat-ai-mode/official/wxa-skills-validate/references/DELIVERY_TEMPLATE.md',
    'wechat-ai-mode/official/wxa-skills-validate/references/VALIDATE_RULES.md',
    'wechat-ai-mode/official/wxa-skills-validate/scripts/execute.mjs',
    'wechat-ai-mode/official/wxa-skills-validate/scripts/lib.mjs',
    'wechat-ai-mode/official/wxa-skills-validate/scripts/render.mjs',
    'wechat-ai-mode/official/wxa-skills-validate/scripts/validate.mjs',
    'ponytail/README.md',
    'ponytail/minimal-change.md',
    'ponytail/review-and-audit.md',
    'ponytail/debt.md',
    'ponytail/task-to-pr.md',
    'ponytail/anti-patterns.md',
    'ponytail/SOURCES.md',
    'kubai-icons/README.md',
    'kubai-icons/usage.md',
    'kubai-icons/catalog.md',
    'kubai-icons/catalog.json',
    'kubai-icons/LICENSE-ICONS',
    'kubai-icons/SOURCES.md',
    'huashu-design/README.md',
    'huashu-design/workflow.md',
    'huashu-design/modules.md',
    'huashu-design/polish-and-review.md',
    'huashu-design/anti-patterns.md',
    'huashu-design/SOURCES.md',
    'huashu-design/LICENSE',
    'scan-redlines.mjs',
  ]);
  for (const file of SKILL_FILES) {
    const content = read(join('skills', file));
    for (const match of content.matchAll(/`((?:alibaba-java|f2e-spec|reference|examples|templates|spring-boot|python|vue3|frontend-design|wechat-miniprogram|wxa-skills-generate|wxa-skills-validate|wechat-ai-mode|engineering|ponytail|kubai-icons|huashu-design|architecture|agentic-engineering|security-assistant)\/[^`\s]+|scan-redlines\.mjs|AGENTS\.snippet\.md)`/g)) {
      const ref = match[1];
      assert.ok(known.has(ref), `${file} references unknown resource ${ref}`);
      assert.ok(existsSync(join(ROOT, 'resources', ref)), `${file} references missing ${ref}`);
    }
  }
});

test('modern Java and examples are wired into the Java skill', () => {
  const java = read('skills/alibaba-java-standards.md');
  assert.match(java, /01a-naming\.md/);
  assert.match(java, /01f-concurrency\.md/);
  assert.match(java, /09-modern-java\.md/);
  assert.match(java, /examples\//);
  assert.match(java, /git diff --name-only/);
  assert.match(java, /Review 输出格式/);
});

test('process skill auto-selects and fullstack skills link to it', () => {
  const process = read('skills/software-engineering-process.md');
  for (const token of ['自动选择', 'V-Model', 'Spiral', 'Scrum', 'Kanban', 'XP', 'DevOps', 'PROCESS.md', 'DoR', 'DoD']) {
    assert.ok(process.includes(token), `process skill missing ${token}`);
  }
  assert.match(process, /不要停下来问|不先问/);
  assert.match(process, /templates\/PROCESS\.md/);
  const template = read('resources/templates/PROCESS.md');
  for (const token of ['项目画像', '流程选择', '执行节奏', '产物与门禁', '重选条件', '变更记录']) {
    assert.ok(template.includes(token), `PROCESS template missing ${token}`);
  }
  for (const file of [
    'fullstack-monolith-dev.md',
    'fullstack-monolith-debug.md',
    'fullstack-microservice-dev.md',
    'fullstack-microservice-debug.md',
  ]) {
    assert.match(read(`skills/${file}`), /software-engineering-process/, `${file} does not link process skill`);
  }
});

test('active skills do not pin technology versions', () => {
  const active = [
    ...SKILL_FILES.map((file) => `skills/${file}`),
    'resources/alibaba-java/09-modern-java.md',
    'resources/f2e-spec/toolchain.md',
    'resources/AGENTS.snippet.md',
  ];
  for (const file of active) {
    const content = read(file);
    assert.doesNotMatch(
      content,
      /Spring Boot\s*3\.5|Spring Cloud\s*2025|Spring Cloud Alibaba\s*2025|java\.version\s*=\s*21|JDK 21（LTS）|MySQL\s*8\b/,
      `${file} still pins a technology version`,
    );
  }
  assert.match(read('skills/fullstack-microservice-dev.md'), /版本与兼容（以项目为准）/);
  assert.match(read('resources/alibaba-java/09-modern-java.md'), /按项目 JDK 版本选择/);
  assert.match(read('resources/alibaba-java/09-modern-java.md'), /不要求升级/);
  assert.match(read('resources/reference/README.md'), /不再作为强制约束|版本锁定不再生效/);
});

test('scanner is executable, documented, and has a bin shebang', () => {
  const scanner = read('resources/scan-redlines.mjs');
  assert.match(scanner, /^#!\/usr\/bin\/env node/);
  assert.match(scanner, /--changed-only/);
  assert.match(scanner, /--baseline/);
  assert.match(scanner, /--write-baseline/);
  assert.match(scanner, /--format sarif/);
  assert.match(scanner, /\.dsh\/redlines\.json/);
});

test('README documents the two marketplaces and the npm gate', () => {
  const readme = read('README.md');
  assert.match(readme, /DSH Market/);
  assert.match(readme, /DSH Plugin Hub/);
  assert.match(readme, /npm/);
  assert.match(readme, /dsh plugin --profile web add dsh-agent-prompts/);
  assert.match(readme, /https:\/\/www\.npmjs\.com\/package\/dsh-agent-prompts/);
  assert.match(readme, /npm 已发布/);
  assert.match(readme, /dsh-agent-prompts-scan/);
  assert.match(readme, /## FAQ|## 常见问题/);
  assert.match(readme, /AGENTS\.snippet\.md|AGENTS\.md/);
});

test('examples index lists every example file', () => {
  const examples = readdirSync(join(ROOT, 'resources', 'examples')).filter((file) => file.endsWith('.md') && file !== 'README.md');
  const index = read('resources/examples/README.md');
  for (const file of examples) {
    assert.ok(index.includes(`\`${file}\``), `examples/README.md missing ${file}`);
  }
});

test('spring boot, vue and design skills are wired to their resources', () => {
  const spring = read('skills/spring-boot-engineering.md');
  for (const token of ['spring-boot/api-and-service.md', 'spring-boot/testing-and-modulith.md', 'spring-boot/anti-patterns.md', 'Testcontainers', 'ArchUnit', 'Modulith']) {
    assert.ok(spring.includes(token), `spring skill missing ${token}`);
  }
  const vue = read('skills/vue3-engineering.md');
  for (const token of ['vue3/core.md', 'vue3/ecosystem.md', 'vue3/debugging.md', 'vue3/anti-patterns.md', 'Composition API', 'Pinia', 'Vitest']) {
    assert.ok(vue.includes(token), `vue skill missing ${token}`);
  }
  const design = read('skills/frontend-design-craft.md');
  for (const token of ['frontend-design/brief-and-direction.md', 'frontend-design/visual-review.md', 'frontend-design/browser-check.md', 'frontend-design/anti-slop.md', '1440', '390', 'prefers-reduced-motion']) {
    assert.ok(design.includes(token), `design skill missing ${token}`);
  }
  const agents = read('resources/AGENTS.snippet.md');
  for (const token of ['spring-boot-engineering', 'vue3-engineering', 'frontend-design-craft', 'engineering/delivery.md']) {
    assert.ok(agents.includes(token), `AGENTS snippet missing ${token}`);
  }
});

test('reference analysis covers every source and authoring guidance exists', () => {
  const analysis = read('docs/REFERENCE-SKILL-ANALYSIS.md');
  for (const token of [
    'sivaprasadreddy/sivalabs-agent-skills',
    'Lanqiao-Luca/ai-java-workflow',
    'vuejs-ai/skills',
    'antfu/skills',
    'vueuse/skills',
    'anthropics/skills',
    'Leonxlnx/taste-skill',
    'pbakaus/impeccable',
  ]) {
    assert.ok(analysis.includes(token), `reference analysis missing ${token}`);
  }
  assert.match(analysis, /许可|license/i);
  assert.match(analysis, /没有照搬|不复制/);
  assert.ok(existsSync(join(ROOT, 'docs', 'SKILL-AUTHORING.md')));
});

test('new resource packs stay version-neutral', () => {
  const files = [
    'resources/spring-boot/README.md',
    'resources/spring-boot/api-and-service.md',
    'resources/spring-boot/testing-and-modulith.md',
    'resources/spring-boot/security.md',
    'resources/spring-boot/quality-and-local.md',
    'resources/vue3/README.md',
    'resources/vue3/core.md',
    'resources/vue3/ecosystem.md',
    'resources/vue3/component-patterns.md',
    'resources/frontend-design/README.md',
    'resources/frontend-design/brief-and-direction.md',
    'resources/frontend-design/browser-check.md',
    'resources/engineering/README.md',
    'resources/engineering/evidence-and-review.md',
    'resources/engineering/delivery.md',
  ];
  const hardPin = /Spring Boot\s*\d+\.\d+|Spring Cloud\s+20\d\d|Vue\s+3\.\d+|JDK\s+2\d|MySQL\s+8|ESLint\s+9\.\d+/;
  for (const file of files) {
    assert.doesNotMatch(read(file), hardPin, `${file} pins a concrete version`);
  }
  assert.match(read('resources/spring-boot/README.md'), /按项目版本|版本以项目/);
  assert.match(read('resources/vue3/README.md'), /按项目/);
});

test('trigger matrix covers every skill and key scenarios', () => {
  const matrix = read('docs/TRIGGER-MATRIX.md');
  for (const spec of SKILLS) {
    assert.ok(matrix.includes(spec.name), `trigger matrix missing ${spec.name}`);
  }
  for (const token of ['新建', '排障', '评审', 'Testcontainers', 'XSS', '落地页', 'Scrum']) {
    assert.ok(matrix.includes(token), `trigger matrix missing scenario ${token}`);
  }
});

test('delivery templates exist and carry evidence fields', () => {
  for (const [file, tokens] of [
    ['REQUIREMENTS.md', ['验收', '改变项', '保持项', '未决']],
    ['DESIGN.md', ['方案', '取舍', '验证']],
    ['REVIEW.md', ['关闭标准', 'PASS/FAIL/NOT_RUN']],
    ['DELIVERY.md', ['实现', '推送', '部署', '恢复点']],
  ]) {
    const content = read(`resources/templates/${file}`);
    for (const token of tokens) {
      assert.ok(content.includes(token), `${file} missing ${token}`);
    }
  }
});

test('frontend resource toolbox covers all requested sources', () => {
  const docs = [
    'resources/frontend-design/toolbox.md',
    'resources/frontend-design/workflow.md',
    'resources/frontend-design/layout-recipes.md',
    'resources/frontend-design/color-and-type.md',
    'resources/frontend-design/asset-sources.md',
    'resources/frontend-design/component-sources.md',
    'resources/frontend-design/motion-and-effects.md',
    'resources/frontend-design/SOURCES.md',
  ].map(read).join('\n');
  for (const url of [
    'https://animejs.com/documentation',
    'https://www.shadcn.net/zh/docs',
    'https://magicui.design/',
    'https://shaders.com/',
    'https://leibox.pantoria.cn/',
    'https://uiverse.io/',
    'https://iconpark.oceanengine.com/home',
    'https://www.dicebear.com/',
    'https://freefonts.space/',
    'https://cssgrid-generator.netlify.app/',
    'https://layout.bradwoods.io/customize',
    'https://uigradients.com/#SexyBlue',
  ]) {
    assert.ok(docs.includes(url), `frontend resources missing ${url}`);
  }
  const design = read('skills/frontend-design-craft.md');
  for (const file of ['workflow.md', 'toolbox.md', 'layout-recipes.md', 'color-and-type.md', 'asset-sources.md', 'component-sources.md', 'motion-and-effects.md', 'SOURCES.md']) {
    assert.ok(design.includes(`frontend-design/${file}`), `design skill missing ${file}`);
  }
});

test('frontend design method sources are wired into the workflow', () => {
  const docs = [
    'resources/frontend-design/design-intelligence.md',
    'resources/frontend-design/polish-and-review.md',
    'resources/frontend-design/SOURCES.md',
  ].map(read).join('\n');
  for (const url of [
    'https://github.com/Leonxlnx/taste-skill',
    'https://github.com/pbakaus/impeccable',
    'https://github.com/Nutlope/hallmark',
    'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    'https://interfaces.dev/magazine/skills',
  ]) {
    assert.ok(docs.includes(url), `design sources missing ${url}`);
  }
  const skill = read('skills/frontend-design-craft.md');
  for (const token of ['design-intelligence.md', 'polish-and-review.md', 'Floor', 'fresh-context', 'state-machine', '80 words']) {
    assert.ok(skill.includes(token), `design skill missing ${token}`);
  }
});

test('frontend design default spacing favors medium-high density with explicit marketing exceptions', () => {
  const skill = read('skills/frontend-design-craft.md');
  for (const token of ['默认中高密度', '卡片间距 < 卡片内边距 < 区块间距', '14–18px', '10–14px', '20–28px', '>48px', '44×44px']) {
    assert.ok(skill.includes(token), `design skill missing spacing rule ${token}`);
  }
  const intelligence = read('resources/frontend-design/design-intelligence.md');
  for (const token of ['默认间距（内容/工具优先）', '卡片内边距', '卡片间距', '区块间距', '营销/品牌/展示页', '>48px', '4/8/12/16/24/32/48/64']) {
    assert.ok(intelligence.includes(token), `design intelligence missing spacing token ${token}`);
  }
  const antiSlop = read('resources/frontend-design/anti-slop.md');
  for (const token of ['## 间距与密度', '32–40px', '24–32px', '96–128px', '40–44px']) {
    assert.ok(antiSlop.includes(token), `anti-slop missing spacing token ${token}`);
  }
  const review = read('resources/frontend-design/visual-review.md');
  for (const token of ['默认中高密度', '卡片间距 < 卡片内边距 < 区块间距', '32px+', '24px+', '96px+']) {
    assert.ok(review.includes(token), `visual review missing spacing token ${token}`);
  }
  for (const file of ['resources/frontend-design/brief-and-direction.md', 'resources/frontend-design/polish-and-review.md', 'resources/frontend-design/workflow.md', 'resources/AGENTS.snippet.md']) {
    assert.match(read(file), /默认中高密度/, `${file} missing spacing guidance`);
  }
  const index = read('resources/frontend-design/README.md');
  for (const token of ['四条底线', '默认中高密度', '间距与密度反模式']) {
    assert.ok(index.includes(token), `frontend resource index missing ${token}`);
  }
});

test('design skill calibration records the fresh pull and corrected counts', () => {
  const doc = read('docs/DESIGN-SKILL-CALIBRATION.md');
  for (const token of ['2.5.1', '4.13.8', '2.0.0', '80 可检索', '23 栈', '16 条 Floor', 'state-machine', '51 个主题']) {
    assert.ok(doc.includes(token), `calibration missing ${token}`);
  }
});

test('Python skill and official sources are wired', () => {
  const skill = read('skills/python-engineering.md');
  for (const token of ['pyproject', 'requires-python', 'Ruff', 'mypy', 'pytest', 'asyncio', 'TaskGroup', 'P0', 'eval', 'pickle', 'shell=True']) {
    assert.ok(skill.includes(token), `python skill missing ${token}`);
  }
  const docs = [
    'resources/python/README.md',
    'resources/python/project-layout.md',
    'resources/python/typing-and-style.md',
    'resources/python/testing-and-quality.md',
    'resources/python/web-cli-data.md',
    'resources/python/security-and-ops.md',
    'resources/python/SOURCES.md',
  ].map(read).join('\n');
  for (const url of [
    'https://docs.python.org/3/',
    'https://packaging.python.org/',
    'https://docs.astral.sh/ruff/',
    'https://mypy.readthedocs.io/',
    'https://docs.pytest.org/',
  ]) {
    assert.ok(docs.includes(url), `python sources missing ${url}`);
  }
});

test('engineering discipline skill and source review are wired', () => {
  const skill = read('skills/engineering-discipline.md');
  for (const token of ['设计树', 'GLOSSARY.md', 'ADR', 'tracer bullet', 'TDD', 'seam', 'Standards', 'Spec', 'PR', 'handoff', '工程纪律']) {
    assert.ok(skill.includes(token), `engineering skill missing ${token}`);
  }
  const review = read('docs/MATTPOCOCK-SKILLS-REVIEW.md');
  for (const token of ['349eb107553f051004ac8fb48323ba4e0e804193', 'MIT', '19 个核心', 'grilling', 'tdd', 'diagnosing-bugs', 'code-review', 'wizard', 'triage', 'wayfinder']) {
    assert.ok(review.includes(token), `source review missing ${token}`);
  }
  const sources = read('resources/engineering/SOURCES.md');
  assert.match(sources, /mattpocock\/skills/);
  assert.match(sources, /MIT/);
});

test('architecture and agentic engineering skills plus source review are wired', () => {
  const arch = read('skills/software-architecture.md');
  for (const token of ['技术栈无关', '质量属性', '模块边界', 'API', '数据所有权', '可观测性', '安全', 'CI/CD', 'spring-boot-engineering', 'python-engineering']) {
    assert.ok(arch.includes(token), `architecture skill missing ${token}`);
  }
  const agentic = read('skills/agentic-engineering.md');
  for (const token of ['AGENTS.md', '上下文', '子代理', 'MCP', 'DSH', '验证', '跨模型']) {
    assert.ok(agentic.includes(token), `agentic skill missing ${token}`);
  }
  const review = read('docs/CLAUDE-CODE-BEST-PRACTICE-REVIEW.md');
  for (const token of ['33d3e286d8f5805b23b58bbe917aed1b1c60fbad', '84 条', 'MIT', 'Spring Boot + Vue', '自动', 'Ralph']) {
    assert.ok(review.includes(token), `claude-code-best-practice review missing ${token}`);
  }
});

test('README positions the plugin as a complete stack-agnostic software development plugin', () => {
  const readme = read('README.md');
  for (const token of ['完整软件开发技能包', '技术栈无关', 'Go / Rust', '不是使用前提', 'software-architecture', 'agentic-engineering']) {
    assert.ok(readme.includes(token), `README missing positioning token ${token}`);
  }
  const en = read('README.en.md');
  for (const token of ['complete software-development skill pack', 'stack-agnostic', 'Go / Rust', 'not the default architecture', 'agentic-engineering']) {
    assert.ok(en.includes(token), `README.en missing positioning token ${token}`);
  }
});

test('security assistant skill and Trivy source review are wired', () => {
  const skill = read('skills/security-assistant.md');
  for (const token of ['Trivy', 'vuln,secret,misconfig', '--exit-code 1', 'SARIF', 'SBOM', 'VEX', '.trivyignore.yaml', '密钥', '离线', '不自动']) {
    assert.ok(skill.includes(token), `security skill missing ${token}`);
  }
  const review = read('docs/TRIVY-SECURITY-REVIEW.md');
  for (const token of ['d44b6ba48c7fcb34d97fb7e79295697a1aab8678', 'Apache-2.0', 'v0.77.0', 'telemetry', 'exit-code', '不自动安装', '未安装']) {
    assert.ok(review.includes(token), `Trivy review missing ${token}`);
  }
  const sources = read('resources/security-assistant/SOURCES.md');
  assert.match(sources, /aquasecurity\/trivy/);
  assert.match(sources, /Apache/);
});

test('both project READMEs embed all three architecture/loading/process diagrams', () => {
  for (const file of ['README.md', 'README.en.md']) {
    const text = read(file);
    for (const image of ['dsh-architecture.png', 'dsh-skill-load-flow.png', 'dsh-process-select.png']) {
      assert.ok(text.includes(`](./docs/images/${image})`), `${file} missing diagram ${image}`);
      const imagePath = `docs/images/${image}`;
      assert.ok(existsSync(join(ROOT, imagePath)), `${imagePath} missing`);
      assert.ok(statSync(join(ROOT, imagePath)).size > 100000, `${imagePath} too small`);
    }
  }
});

test('Huashu Design workflow, gates, medium specs, license review, and frontend routing are wired', () => {
  const skill = read('skills/huashu-design.md');
  for (const token of ['三方向', '六个候选', 'direction-approved.md', 'product-facts.md', 'polish-log.md', 'ask_user_question', 'subagent', 'kubai-icons', 'PPTX', 'App Store', '不随本插件', 'MIT']) {
    assert.ok(skill.includes(token), `huashu skill missing ${token}`);
  }
  const workflow = read('resources/huashu-design/workflow.md');
  for (const token of ['spec.md', '三方向', '不要问了', '方向批准', 'polish-log.md', 'load_workspace_dependencies', '未随本插件']) {
    assert.ok(workflow.includes(token), `huashu workflow missing ${token}`);
  }
  const modules = read('resources/huashu-design/modules.md');
  for (const token of ['1320×2868', '1242×1660', '1920×1080', '5:4', 'PolyForm Shield', 'prefers-reduced-motion']) {
    assert.ok(modules.includes(token), `huashu modules missing ${token}`);
  }
  const polish = read('resources/huashu-design/polish-and-review.md');
  for (const token of ['最伤的三处', '概念', '一致性', 'Quick Wins', '没有经过看图打磨']) {
    assert.ok(polish.includes(token), `huashu polish missing ${token}`);
  }
  const license = read('resources/huashu-design/LICENSE');
  assert.match(license, /MIT License/);
  assert.match(license, /alchaincyf/);
  const review = read('docs/HUASHU-DESIGN-REVIEW.md');
  for (const token of ['ba83cc2e3b6554b353edda6bc1cf2254a1c697f7', 'MIT', 'PolyForm Shield', '236', '未安装', '0.20.0']) {
    assert.ok(review.includes(token), `huashu review missing ${token}`);
  }
  const frontend = read('skills/frontend-design-craft.md');
  assert.match(frontend, /huashu-design/);
});

test('Kubai Icons selection skill, catalog counts, style differences, and license boundaries are wired', () => {
  const skill = read('skills/kubai-icons.md');
  for (const token of ['layered', 'duotone', 'line', 'kubai-icons-react', 'kubai-icons-vue', 'catalog.json', 'aria-hidden', 'trigger', 'MIT', 'kubai-icons-style', '不自动']) {
    assert.ok(skill.includes(token), `kubai skill missing ${token}`);
  }
  const catalog = JSON.parse(read('resources/kubai-icons/catalog.json'));
  assert.equal(catalog.styles.layered.count, 3168);
  assert.equal(catalog.styles.duotone.count, 822);
  assert.equal(catalog.styles.line.count, 1463);
  assert.equal(catalog.styles.layered.names.length, 3168);
  const has = (style, name) => catalog.styles[style].names.includes(name);
  assert.ok(has('layered', 'folder') && has('duotone', 'folder') && has('line', 'folder'));
  assert.ok(has('line', 'plus') && !has('layered', 'plus') && !has('duotone', 'plus'));
  assert.ok(has('layered', 'circle-check') && has('duotone', 'circle-check') && has('line', 'circle-check'));
  assert.ok(has('layered', 'chevron-left') && !has('duotone', 'chevron-left') && has('line', 'chevron-left'));
  assert.ok(!has('layered', 'upload') && has('duotone', 'upload') && has('line', 'upload'));
  assert.ok(has('layered', 'cloud-upload') && has('duotone', 'cloud-upload') && has('line', 'cloud-upload'));
  const usage = read('resources/kubai-icons/usage.md');
  assert.match(usage, /MIT/);
  assert.match(usage, /DynamicIcon/);
  assert.match(usage, /prefers-reduced-motion/);
  const license = read('resources/kubai-icons/LICENSE-ICONS');
  assert.match(license, /MIT License/);
  assert.match(license, /Kubai087/);
  const review = read('docs/KUBAI-ICONS-REVIEW.md');
  for (const token of ['8ca4c7eccc136f1b377ee7931d6927d45f0d5128', 'source-available', 'MIT', '0.33.1', '未']) {
    assert.ok(review.includes(token), `Kubai review missing ${token}`);
  }
  const frontend = read('skills/frontend-design-craft.md');
  assert.ok(frontend.includes('kubai-icons'));
  const f2e = read('skills/f2e-spec.md');
  assert.ok(f2e.includes('kubai-icons'));
});

test('Ponytail minimal-change mode, review/audit/debt, and source review are wired', () => {
  const skill = read('skills/ponytail.md');
  for (const token of ['lite', 'full', 'ultra', 'YAGNI', 'shortcut:', 'ponytail-review', 'ponytail-audit', 'ponytail-debt', 'ponytail-task-to-pr', '不自动合并', '安全']) {
    assert.ok(skill.includes(token), `ponytail skill missing ${token}`);
  }
  const review = read('docs/PONYTAIL-REVIEW.md');
  for (const token of ['c01848810e995f356b91dfcf5d1d24fa8c5dda67', 'MIT', 'benchmark', 'task-to-pr', '未运行', 'hooks']) {
    assert.ok(review.includes(token), `Ponytail review missing ${token}`);
  }
  const sources = read('resources/ponytail/SOURCES.md');
  assert.match(sources, /DietrichGebert\/ponytail/);
  assert.match(sources, /MIT/);
  const discipline = read('skills/engineering-discipline.md');
  assert.match(discipline, /ponytail/);
  assert.match(discipline, /极简/);
});

test('WeChat AI-mode generate/validate and official MIT engines are wired', () => {
  const gen = read('skills/wxa-skills-generate.md');
  for (const token of ['wxa-skills-validate', 'lazyCodeLoading', 'requiredComponents', '独立分包', 'JSAPI', '不可逆', 'handoff', 'wxa-skills-generate/SKILL.md']) {
    assert.ok(gen.includes(token), `wxa generate missing ${token}`);
  }
  const val = read('skills/wxa-skills-validate.md');
  for (const token of ['V001', 'buildStatus', 'execute', 'render', 'destructive', 'overflow monitor=on', 'DELIVERY.md', 'validate.mjs']) {
    assert.ok(val.includes(token), `wxa validate missing ${token}`);
  }
  const license = read('resources/wechat-ai-mode/official/LICENSE');
  assert.match(license, /MIT License/);
  assert.match(license, /wechat-miniprogram/);
  const review = read('docs/WXA-AI-MODE-SKILLS-REVIEW.md');
  for (const token of ['9bd1f25a7051ff137206f15251f716536f8409e9', '0.2.3', '0.3.0', 'miniprogram-automator', 'MIT', '没有运行']) {
    assert.ok(review.includes(token), `wxa review missing ${token}`);
  }
  const source = read('resources/wechat-ai-mode/SOURCES.md');
  assert.match(source, /wechat-miniprogram\/ai-mode-skills/);
  assert.match(source, /MIT/);
});

test('WeChat mini program skill and official sources are wired', () => {
  const skill = read('skills/wechat-miniprogram-engineering.md');
  for (const token of ['WXML', 'WXSS', 'setData', 'wx.login', 'wx.requestPayment', '真机', '审核', '隐私', 'rpx', '安全区']) {
    assert.ok(skill.includes(token), `wechat skill missing ${token}`);
  }
  const docs = [
    'resources/wechat-miniprogram/README.md',
    'resources/wechat-miniprogram/workflow.md',
    'resources/wechat-miniprogram/framework.md',
    'resources/wechat-miniprogram/mobile-standards.md',
    'resources/wechat-miniprogram/quality-and-release.md',
    'resources/wechat-miniprogram/SOURCES.md',
  ].map(read).join('\n');
  for (const url of [
    'https://developers.weixin.qq.com/miniprogram/dev/framework/',
    'https://developers.weixin.qq.com/miniprogram/design/',
    'https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools.html',
    'https://developers.weixin.qq.com/miniprogram/product/',
    'https://developers.weixin.qq.com/miniprogram/product/reject.html',
    'https://developers.weixin.qq.com/miniprogram/dev/framework/performance/',
    'https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/login.html',
  ]) {
    assert.ok(docs.includes(url), `wechat sources missing ${url}`);
  }
});

test('Vue SFC order is mandatory in the active skills', () => {
  const vue = read('skills/vue3-engineering.md');
  assert.match(vue, /SFC 块顺序必须/);
  assert.match(vue, /template.*script.*style/);
  const f2e = read('skills/f2e-spec.md');
  assert.match(f2e, /SFC 块顺序必须/);
  const core = read('resources/vue3/core.md');
  assert.match(core, /SFC 结构（强制顺序）/);
  assert.ok(core.indexOf('<template') < core.indexOf('<script'), 'core.md example should put template first');
  assert.ok(core.indexOf('<script') < core.indexOf('<style'), 'core.md example should put script before style');
  assert.match(read('resources/examples/vue-sfc-order.md'), /F2E_SFC_ORDER/);
});

test('CHANGELOG records 0.20.1, 0.20.0, 0.19.0, 0.18.0, 0.17.0, 0.16.0, 0.15.0, 0.14.0, 0.13.2, 0.13.1, 0.13.0 and earlier releases', () => {
  const changelog = read('CHANGELOG.md');
  assert.match(changelog, /## 0\.20\.1/);
  assert.match(changelog, /默认中高密度/);
  assert.match(changelog, /## 0\.20\.0/);
  assert.match(changelog, /huashu-design/);
  assert.match(changelog, /HUASHU-DESIGN-REVIEW/);
  assert.match(changelog, /## 0\.19\.0/);
  assert.match(changelog, /Kubai Icons/);
  assert.match(changelog, /KUBAI-ICONS-REVIEW/);
  assert.match(changelog, /## 0\.18\.0/);
  assert.match(changelog, /ponytail/);
  assert.match(changelog, /PONYTAIL-REVIEW/);
  assert.match(changelog, /## 0\.17\.0/);
  assert.match(changelog, /wxa-skills-generate/);
  assert.match(changelog, /WXA-AI-MODE-SKILLS-REVIEW/);
  assert.match(changelog, /## 0\.16\.0/);
  assert.match(changelog, /security-assistant/);
  assert.match(changelog, /TRIVY-SECURITY-REVIEW/);
  assert.match(changelog, /## 0\.15\.0/);
  assert.match(changelog, /software-architecture/);
  assert.match(changelog, /agentic-engineering/);
  assert.match(changelog, /CLAUDE-CODE-BEST-PRACTICE-REVIEW/);
  assert.match(changelog, /## 0\.14\.0/);
  assert.match(changelog, /engineering-discipline/);
  assert.match(changelog, /MATTPOCOCK-SKILLS-REVIEW/);
  assert.match(changelog, /## 0\.13\.2/);
  assert.match(changelog, /npm 已发布/);
  assert.match(changelog, /## 0\.13\.1/);
  assert.match(changelog, /dsh-plugin\.org/);
  assert.match(changelog, /## 0\.13\.0/);
  assert.match(changelog, /python-engineering/);
  assert.match(changelog, /resources\/python/);
  assert.match(changelog, /## 0\.12\.0/);
  assert.match(changelog, /DESIGN-SKILL-CALIBRATION\.md/);
  assert.match(changelog, /16 条 Floor/);
  assert.match(changelog, /## 0\.11\.0/);
  assert.match(changelog, /design-intelligence\.md/);
  assert.match(changelog, /polish-and-review\.md/);
  assert.match(changelog, /## 0\.10\.2/);
  assert.match(changelog, /开篇介绍/);
  assert.match(changelog, /## 0\.10\.1/);
  assert.match(changelog, /微信小程序与移动端/);
  assert.match(changelog, /## 0\.10\.0/);
  assert.match(changelog, /wechat-miniprogram-engineering/);
  assert.match(changelog, /mobile-standards\.md/);
  assert.match(changelog, /## 0\.9\.0/);
  assert.match(changelog, /toolbox\.md/);
  assert.match(changelog, /SOURCES\.md/);
  assert.match(changelog, /## 0\.8\.0/);
  assert.match(changelog, /F2E_SFC_ORDER/);
  assert.match(changelog, /vue-sfc-order\.md/);
  assert.match(changelog, /## 0\.7\.0/);
  assert.match(changelog, /AGENTS\.md/);
  assert.match(changelog, /check-design\.mjs/);
  assert.match(changelog, /security\.md/);
  assert.match(changelog, /TRIGGER-MATRIX\.md/);
  assert.match(changelog, /## 0\.6\.0/);
  assert.match(changelog, /spring-boot-engineering/);
  assert.match(changelog, /vue3-engineering/);
  assert.match(changelog, /frontend-design-craft/);
  assert.match(changelog, /## 0\.5\.1/);
  assert.match(changelog, /templates\/PROCESS\.md/);
  assert.match(changelog, /## 0\.5\.0/);
  assert.match(changelog, /software-engineering-process/);
  assert.match(changelog, /## 0\.3\.0/);
  assert.match(changelog, /changed-only|baseline|拆分|SARIF/i);
});

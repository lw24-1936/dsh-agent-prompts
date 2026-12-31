import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const NPM = 'npm';

function runNpm(args, cwd) {
  const options = { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 };
  if (process.platform === 'win32') {
    // Windows 的 npm 是 .cmd，node 直接 spawn 会 EINVAL；用 shell 执行单个命令串，
    // 避免「shell + args 数组」的 DEP0190。测试参数均为本地生成、不含空格。
    return spawnSync(`${NPM} ${args.join(' ')}`, { ...options, shell: true });
  }
  return spawnSync(NPM, args, options);
}

test('packed tarball installs and exposes twenty-one skills plus scanner', { timeout: 120000 }, async () => {
  const npmVersion = runNpm(['--version'], ROOT);
  if (npmVersion.status !== 0) {
    test.skip('npm not available');
    return;
  }
  const packDir = mkdtempSync(join(tmpdir(), 'dsh-pack-'));
  const installDir = mkdtempSync(join(tmpdir(), 'dsh-install-'));
  try {
    const pack = runNpm(['pack', '--json', '--pack-destination', packDir], ROOT);
    assert.equal(pack.status, 0, pack.stderr);
    let parsed;
    try {
      parsed = JSON.parse(pack.stdout.trim());
    } catch {
      parsed = JSON.parse(pack.stdout.slice(pack.stdout.indexOf('[')));
    }
    const filename = parsed[0].filename;
    const tarball = join(packDir, filename);
    assert.ok(existsSync(tarball), `tarball missing: ${tarball}`);

    writeFileSync(join(installDir, 'package.json'), JSON.stringify({
      name: 'dsh-agent-prompts-tarball-check',
      private: true,
      type: 'module',
    }), 'utf8');
    const install = runNpm(['install', tarball, '--no-audit', '--no-fund', '--ignore-scripts'], installDir);
    assert.equal(install.status, 0, install.stderr);

    const installed = join(installDir, 'node_modules', 'dsh-agent-prompts');
    const pkg = JSON.parse(readFileSync(join(installed, 'package.json'), 'utf8'));
    assert.equal(pkg.version, '0.20.1');
    assert.equal(pkg.icon, './icon.svg');
    assert.equal(pkg.exports['./icon'], './icon.svg');
    assert.equal(pkg.bin['dsh-agent-prompts-scan'], './resources/scan-redlines.mjs');
    assert.equal(pkg.bin['dsh-agent-prompts-design'], './resources/frontend-design/check-design.mjs');
    for (const file of [
      'icon.svg',
      'lib/index.js',
      'skills/alibaba-java-standards.md',
      'skills/spring-boot-engineering.md',
      'skills/python-engineering.md',
      'skills/vue3-engineering.md',
      'skills/frontend-design-craft.md',
      'skills/huashu-design.md',
      'skills/kubai-icons.md',
      'skills/wechat-miniprogram-engineering.md',
      'skills/wxa-skills-generate.md',
      'skills/wxa-skills-validate.md',
      'skills/software-engineering-process.md',
      'skills/engineering-discipline.md',
      'skills/ponytail.md',
      'skills/software-architecture.md',
      'skills/agentic-engineering.md',
      'skills/security-assistant.md',
      'resources/scan-redlines.mjs',
      'resources/alibaba-java/01a-naming.md',
      'resources/alibaba-java/09-modern-java.md',
      'resources/reference/fullstack-single.original.md',
      'resources/spring-boot/api-and-service.md',
      'resources/spring-boot/security.md',
      'resources/spring-boot/quality-and-local.md',
      'resources/vue3/core.md',
      'resources/vue3/component-patterns.md',
      'resources/frontend-design/browser-check.md',
      'resources/frontend-design/check-design.mjs',
      'resources/frontend-design/workflow.md',
      'resources/frontend-design/design-intelligence.md',
      'resources/frontend-design/polish-and-review.md',
      'resources/frontend-design/toolbox.md',
      'resources/frontend-design/SOURCES.md',
      'resources/python/README.md',
      'resources/python/project-layout.md',
      'resources/python/typing-and-style.md',
      'resources/python/testing-and-quality.md',
      'resources/python/web-cli-data.md',
      'resources/python/security-and-ops.md',
      'resources/python/anti-patterns.md',
      'resources/python/SOURCES.md',
      'resources/wechat-miniprogram/README.md',
      'resources/wechat-miniprogram/workflow.md',
      'resources/wechat-miniprogram/framework.md',
      'resources/wechat-miniprogram/mobile-standards.md',
      'resources/wechat-miniprogram/quality-and-release.md',
      'resources/wechat-miniprogram/anti-patterns.md',
      'resources/wechat-miniprogram/SOURCES.md',
      'resources/engineering/delivery.md',
      'resources/engineering/grilling-and-domain.md',
      'resources/engineering/spec-and-tickets.md',
      'resources/engineering/tdd-and-debugging.md',
      'resources/engineering/code-review-and-pr.md',
      'resources/engineering/implementation-handoff-research.md',
      'resources/engineering/writing-for-agents.md',
      'resources/engineering/anti-patterns.md',
      'resources/engineering/SOURCES.md',
      'resources/architecture/README.md',
      'resources/architecture/requirements-and-boundaries.md',
      'resources/architecture/api-data-reliability.md',
      'resources/architecture/security-and-delivery.md',
      'resources/architecture/anti-patterns.md',
      'resources/architecture/SOURCES.md',
      'resources/agentic-engineering/README.md',
      'resources/agentic-engineering/context-and-memory.md',
      'resources/agentic-engineering/skills-and-commands.md',
      'resources/agentic-engineering/subagents-and-orchestration.md',
      'resources/agentic-engineering/tools-mcp-and-security.md',
      'resources/agentic-engineering/workflow-and-verification.md',
      'resources/agentic-engineering/anti-patterns.md',
      'resources/agentic-engineering/SOURCES.md',
      'resources/security-assistant/README.md',
      'resources/security-assistant/trivy-workflows.md',
      'resources/security-assistant/triage-and-remediation.md',
      'resources/security-assistant/ci-and-supply-chain.md',
      'resources/security-assistant/anti-patterns.md',
      'resources/security-assistant/SOURCES.md',
      'resources/wechat-ai-mode/README.md',
      'resources/wechat-ai-mode/SOURCES.md',
      'resources/wechat-ai-mode/official/LICENSE',
      'resources/wechat-ai-mode/official/wxa-skills-generate/SKILL.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/ANALYSIS_PATTERNS.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/ATOMIC_COMPONENT_CSS.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/ATOMIC_COMPONENT_DESIGN.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/AUTH_MIGRATION.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/CODE_TEMPLATES.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/COMPONENT_TEMPLATES.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/HALF_SCREEN.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/JSAPI_WHITELIST.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/RUNTIME_PROBE.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/STYLE_MIGRATION.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/references/SUBAGENT_PROTOCOL.md',
      'resources/wechat-ai-mode/official/wxa-skills-generate/scripts/probe.mjs',
      'resources/wechat-ai-mode/official/wxa-skills-generate/scripts/probe-lib.mjs',
      'resources/wechat-ai-mode/official/wxa-skills-validate/SKILL.md',
      'resources/wechat-ai-mode/official/wxa-skills-validate/references/CLI_AGENT_REFERENCE.md',
      'resources/wechat-ai-mode/official/wxa-skills-validate/references/DELIVERY_TEMPLATE.md',
      'resources/wechat-ai-mode/official/wxa-skills-validate/references/VALIDATE_RULES.md',
      'resources/wechat-ai-mode/official/wxa-skills-validate/scripts/execute.mjs',
      'resources/wechat-ai-mode/official/wxa-skills-validate/scripts/lib.mjs',
      'resources/wechat-ai-mode/official/wxa-skills-validate/scripts/render.mjs',
      'resources/wechat-ai-mode/official/wxa-skills-validate/scripts/validate.mjs',
      'resources/ponytail/README.md',
      'resources/ponytail/minimal-change.md',
      'resources/ponytail/review-and-audit.md',
      'resources/ponytail/debt.md',
      'resources/ponytail/task-to-pr.md',
      'resources/ponytail/anti-patterns.md',
      'resources/ponytail/SOURCES.md',
      'resources/kubai-icons/README.md',
      'resources/kubai-icons/usage.md',
      'resources/kubai-icons/catalog.md',
      'resources/kubai-icons/catalog.json',
      'resources/kubai-icons/LICENSE-ICONS',
      'resources/kubai-icons/SOURCES.md',
      'resources/huashu-design/README.md',
      'resources/huashu-design/workflow.md',
      'resources/huashu-design/modules.md',
      'resources/huashu-design/polish-and-review.md',
      'resources/huashu-design/anti-patterns.md',
      'resources/huashu-design/SOURCES.md',
      'resources/huashu-design/LICENSE',
      'resources/templates/PROCESS.md',
      'resources/templates/DELIVERY.md',
      'docs/REFERENCE-SKILL-ANALYSIS.md',
      'docs/images/dsh-architecture.png',
      'docs/images/dsh-skill-load-flow.png',
      'docs/images/dsh-process-select.png',
      'docs/SKILL-AUTHORING.md',
      'cordis.patch.yml',
      'AGENTS.md',
      'CONTRIBUTING.md',
      'SECURITY.md',
      'docs/ARCHITECTURE.md',
      'docs/DESIGN-SKILL-CALIBRATION.md',
      'docs/DESIGN-CHECK.md',
      'docs/TRIGGER-MATRIX.md',
      'README.md',
      'README.en.md',
      'CHANGELOG.md',
      'NOTICE.md',
      'docs/SCANNER.md',
    ]) {
      assert.ok(existsSync(join(installed, file)), `tarball missing ${file}`);
    }
    assert.match(readFileSync(join(installed, 'resources', 'scan-redlines.mjs'), 'utf8'), /^#!\/usr\/bin\/env node/);

    const moduleUrl = pathToFileURL(join(installed, 'lib', 'index.js')).href;
    const mod = await import(moduleUrl);
    assert.equal(mod.name, 'dsh-agent-prompts');
    assert.deepEqual(mod.inject, ['skills']);
    assert.equal(mod.SKILLS.length, 21);
    assert.deepEqual(mod.SKILLS.map((skill) => skill.name).sort(), [
      'agentic-engineering',
      'alibaba-java-standards',
      'engineering-discipline',
      'f2e-spec',
      'frontend-design-craft',
      'fullstack-microservice-debug',
      'fullstack-microservice-dev',
      'fullstack-monolith-debug',
      'fullstack-monolith-dev',
      'huashu-design',
      'kubai-icons',
      'ponytail',
      'python-engineering',
      'security-assistant',
      'software-architecture',
      'software-engineering-process',
      'spring-boot-engineering',
      'vue3-engineering',
      'wechat-miniprogram-engineering',
      'wxa-skills-generate',
      'wxa-skills-validate',
    ]);
  } finally {
    rmSync(packDir, { recursive: true, force: true });
    rmSync(installDir, { recursive: true, force: true });
  }
});

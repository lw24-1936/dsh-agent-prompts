import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { SKILLS, apply, inject, name } from '../lib/index.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = resolve(HERE, '..');

const EXPECTED = [
  'alibaba-java-standards',
  'spring-boot-engineering',
  'python-engineering',
  'f2e-spec',
  'vue3-engineering',
  'wechat-miniprogram-engineering',
  'wxa-skills-generate',
  'wxa-skills-validate',
  'frontend-design-craft',
  'huashu-design',
  'kubai-icons',
  'software-engineering-process',
  'engineering-discipline',
  'ponytail',
  'software-architecture',
  'agentic-engineering',
  'security-assistant',
  'fullstack-monolith-dev',
  'fullstack-monolith-debug',
  'fullstack-microservice-dev',
  'fullstack-microservice-debug',
];

function fakeContext() {
  const registered = [];
  const warnings = [];
  return {
    ctx: {
      logger: { warn: (message) => warnings.push(message) },
      skills: {
        register(skill) {
          registered.push(skill);
          return () => {
            const index = registered.indexOf(skill);
            if (index >= 0) registered.splice(index, 1);
          };
        },
      },
    },
    registered,
    warnings,
  };
}

test('exports a Cordis plugin contract', () => {
  assert.equal(name, 'dsh-agent-prompts');
  assert.deepEqual(inject, ['skills']);
  assert.equal(typeof apply, 'function');
});

test('registers twenty-one skills in the catalog order', () => {
  const { ctx, registered, warnings } = fakeContext();
  apply(ctx);
  assert.equal(warnings.length, 0);
  assert.deepEqual(registered.map((skill) => skill.name), EXPECTED);
  for (const skill of registered) {
    assert.ok(skill.description.length > 80, `${skill.name} description too short`);
    assert.ok(skill.description.length < 500, `${skill.name} description exceeds catalog cap`);
    assert.ok(skill.content.length > 1000, `${skill.name} content too short`);
    assert.equal(skill.source, 'bundled');
    assert.deepEqual(skill.invocation, { modelInvocable: true, userInvocable: true });
    assert.equal(skill.metadata.pack, 'dsh-agent-prompts');
    assert.equal(skill.resourceBase.kind, 'directory');
    assert.ok(existsSync(skill.resourceBase.path), `${skill.name} resourceBase missing`);
    assert.ok(statSync(skill.resourceBase.path).isDirectory());
  }
});

test('standards skills expose progressive-disclosure resources', () => {
  const { ctx, registered } = fakeContext();
  apply(ctx);
  const java = registered.find((skill) => skill.name === 'alibaba-java-standards');
  const f2e = registered.find((skill) => skill.name === 'f2e-spec');
  assert.equal(java.resourceBase.path, join(PACKAGE_ROOT, 'resources'));
  assert.equal(f2e.resourceBase.path, join(PACKAGE_ROOT, 'resources'));
  assert.match(java.content, /01a-naming\.md/);
  assert.match(java.content, /01f-concurrency\.md/);
  assert.match(java.content, /09-modern-java\.md/);
  assert.match(java.content, /scan-redlines\.mjs/);
  assert.match(java.content, /Alibaba-Java-P0-EXEMPT/);
  assert.match(f2e.content, /f2e-spec\/toolchain\.md/);
  assert.match(f2e.content, /scan-redlines\.mjs/);
  const spring = registered.find((skill) => skill.name === 'spring-boot-engineering');
  const vue = registered.find((skill) => skill.name === 'vue3-engineering');
  const design = registered.find((skill) => skill.name === 'frontend-design-craft');
  assert.match(spring.content, /spring-boot\/api-and-service\.md/);
  assert.match(vue.content, /vue3\/core\.md/);
  assert.match(design.content, /frontend-design\/browser-check\.md/);
  for (const file of [
    'alibaba-java/01a-naming.md',
    'alibaba-java/01f-concurrency.md',
    'alibaba-java/08-appendix.md',
    'alibaba-java/09-modern-java.md',
    'f2e-spec/original.md',
    'f2e-spec/toolchain.md',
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
    'examples/java-threadpool.md',
    'examples/xss.md',
    'AGENTS.snippet.md',
    'scan-redlines.mjs',
  ]) {
    assert.ok(existsSync(join(PACKAGE_ROOT, 'resources', file)), `${file} missing`);
  }
});

test('fullstack skills point at the original documents inside resources', () => {
  const { ctx, registered } = fakeContext();
  apply(ctx);
  const fullstack = registered.filter((skill) => skill.name.startsWith('fullstack-'));
  assert.equal(fullstack.length, 4);
  for (const skill of fullstack) {
    assert.equal(skill.resourceBase.path, join(PACKAGE_ROOT, 'resources'));
    assert.match(skill.content, /alibaba-java-standards/);
    assert.match(skill.content, /f2e-spec/);
  }
  const monolith = fullstack.find((skill) => skill.name === 'fullstack-monolith-dev');
  const micro = fullstack.find((skill) => skill.name === 'fullstack-microservice-dev');
  assert.match(monolith.content, /reference\/fullstack-single\.original\.md/);
  assert.match(micro.content, /reference\/fullstack-microservice\.original\.md/);
});

test('disposal unregisters every skill', () => {
  const { ctx, registered } = fakeContext();
  const dispose = apply(ctx);
  assert.equal(registered.length, 21);
  dispose();
  assert.equal(registered.length, 0);
  dispose();
  assert.equal(registered.length, 0);
});

test('config can limit or disable skills', () => {
  const onlyContext = fakeContext();
  apply(onlyContext.ctx, { only: ['f2e-spec'] });
  assert.deepEqual(onlyContext.registered.map((skill) => skill.name), ['f2e-spec']);

  const disabledContext = fakeContext();
  apply(disabledContext.ctx, { disabled: ['f2e-spec', 'alibaba-java-standards'] });
  assert.equal(disabledContext.registered.length, 19);
  assert.ok(!disabledContext.registered.some((skill) => skill.name === 'f2e-spec'));

  const unknownContext = fakeContext();
  apply(unknownContext.ctx, { disabled: ['not-a-skill'] });
  assert.equal(unknownContext.registered.length, 21);
  assert.match(unknownContext.warnings.join('\n'), /not-a-skill/);
});

test('config rejects invalid shapes and de-duplicates names', () => {
  const invalidContext = fakeContext();
  apply(invalidContext.ctx, { only: 'f2e-spec' });
  assert.equal(invalidContext.registered.length, 21);
  assert.match(invalidContext.warnings.join('\n'), /必须是字符串数组/);

  const duplicateContext = fakeContext();
  apply(duplicateContext.ctx, { only: ['f2e-spec', 'f2e-spec'] });
  assert.deepEqual(duplicateContext.registered.map((skill) => skill.name), ['f2e-spec']);
  assert.match(duplicateContext.warnings.join('\n'), /重复/);

  const conflictContext = fakeContext();
  apply(conflictContext.ctx, { only: ['f2e-spec'], disabled: ['f2e-spec'] });
  assert.deepEqual(conflictContext.registered.map((skill) => skill.name), ['f2e-spec']);
  assert.match(conflictContext.warnings.join('\n'), /only 优先/);

  const nullContext = fakeContext();
  apply(nullContext.ctx, null);
  assert.equal(nullContext.registered.length, 21);
});

test('skill spec files all exist', () => {
  for (const skill of SKILLS) {
    assert.ok(existsSync(join(PACKAGE_ROOT, 'skills', skill.file)), `${skill.file} missing`);
  }
});

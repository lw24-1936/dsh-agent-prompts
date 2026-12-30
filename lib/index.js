/**
 * dsh-agent-prompts —— 全栈开发/排查 + Spring Boot/Vue 3/前端设计 + 阿里 Java/前端规约的 DSH 技能包。
 *
 * 设计：
 *   - 十二个技能各自独立，靠 description 让模型在合适场景自行加载；
 *   - 技能正文放在 skills/*.md，运行时读盘，改文案不用改代码；
 *   - 每个技能声明 resourceBase（统一指向 resources/），模型可按需读取
 *     章节条文、原始文档与红线扫描器，不必一次性塞进上下文；
 *   - 用 skills 服务注册（source: 'bundled'），不依赖文件系统技能目录。
 */

import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = resolve(HERE, '..');
const SKILL_DIR = join(PACKAGE_ROOT, 'skills');

/**
 * 可选配置（在 profile 的 cordis 配置里传）：
 *   only: 只注册这些技能（默认全部）
 *   disabled: 排除这些技能
 * 名字必须与 catalog 中的 kebab-case 完全一致。无 Config schema，
 * 插件保持零运行时依赖；不传时注册全部。
 */

/**
 * description 决定「模型什么时候会想到用它」，必须写清触发场景；
 * 标准类技能的 description 里内联 P0 反例 token，即使模型没加载正文也有强制力。
 */
const SKILLS = [
  {
    file: 'alibaba-java-standards.md',
    name: 'alibaba-java-standards',
    kind: 'standards',
    description:
      '阿里巴巴 Java 开发手册（黄山版）执行层。写/改/review Java 或 SQL 时必须加载。P0 红线：禁 Executors 工厂与裸 new Thread；日期禁 SimpleDateFormat/java.util.Date（用 java.time）；SQL 禁 ${} 拼接、update/delete 必带 where；资源必须 try-with-resources；禁空 catch；集合禁 return null；ThreadLocal 必须 remove。新代码直接合规，被改到的存量代码发现即修复、不可口头豁免。含三级管控、章节路由（01a–09）与红线扫描器。',
    whenToUse:
      '写或修改 Java/SQL、review Java 代码、设计表、处理异常日志、补单测，或需要引用阿里规约编号时。',
  },
  {
    file: 'spring-boot-engineering.md',
    name: 'spring-boot-engineering',
    kind: 'standards',
    description:
      'Spring Boot 工程实践：按业务域分包/模块 API、REST + DTO/值对象 + ProblemDetail、Service 事务与领域事件、JPA 聚合与查询、测试切片/Testcontainers/ArchUnit、Spring Modulith 与 CI 门禁；技术版本按项目 POM/BOM（Boot 2/3/4 差异条件化），不硬绑。写/改/review Spring Boot 代码、搭模块、补测试时加载。',
    whenToUse:
      '写或修改 Spring Boot 应用、设计包结构/REST API/Service 事务/JPA、补切片/Testcontainers/ArchUnit/Modulith 测试，或排查装配/事务/序列化问题时。',
  },
  {
    file: 'python-engineering.md',
    name: 'python-engineering',
    kind: 'standards',
    description:
      'Python 工程实践：pyproject/src 布局、Ruff/mypy/typing、pytest、异常/日志、asyncio/并发、CLI/Web/数据任务、打包/CI/安全；版本按 requires-python 与项目工具，不硬绑。P0 红线：禁 eval/exec、不可信 pickle/yaml.load、subprocess shell=True、verify=False、硬编码密钥、裸 except pass。写/改/review Python 或新建项目时加载。',
    whenToUse:
      '写/改/review Python 代码、新建项目、整理包结构/类型、补 pytest、做 CLI/Web/数据任务、配打包/CI/安全时。',
  },
  {
    file: 'f2e-spec.md',
    name: 'f2e-spec',
    kind: 'standards',
    description:
      '阿里巴巴前端代码规范（F2E Spec）执行层。写/改/review JS/TS/React/Vue（框架与工具链版本按项目）时加载。覆盖 2 空格/100 列/分号/引号、const/let/===、Hooks 规则、v-for 稳定 key、v-if 不与 v-for 同元素、命名与注释、性能、a11y；P0 安全红线：禁 eval、v-html/dangerouslySetInnerHTML 未消毒、target=_blank 缺 noopener。含 ESLint/Prettier/tsconfig 配置与前端红线扫描；Vue 工程联动 vue3-engineering，视觉设计联动 frontend-design-craft，功能图标优先联动 kubai-icons。',
    whenToUse:
      '写或修改前端页面/组件、review 前端代码、配置 ESLint/Prettier、排查渲染或 XSS 问题时。',
  },
  {
    file: 'vue3-engineering.md',
    name: 'vue3-engineering',
    kind: 'standards',
    description:
      'Vue 3 工程实践：Composition API/script setup、响应式与组件边界、props/emits/composables、Vue Router/Pinia/VueUse、Vitest/Playwright、性能与常见坑；Vue 2 用 Options API 等价写法，版本按项目。写/改/review Vue 组件、路由、状态、测试或排查渲染/响应式问题时加载。',
    whenToUse:
      '写或修改 Vue 3 组件/页面、设计 composable、配 Router/Pinia、补 Vitest/Playwright 测试，或排查响应式/渲染/路由/Store 问题时。',
  },
  {
    file: 'wechat-miniprogram-engineering.md',
    name: 'wechat-miniprogram-engineering',
    kind: 'mobile',
    description:
      '微信小程序工程实践：注册/AppID→开发者工具→app.json/页面/自定义组件→WXML/WXSS/JS/TS→网络/登录/支付→分包/性能→隐私/审核/发布。覆盖小程序生命周期、setData、路由、rpx/安全区、微信设计指南、真机调试、常见拒绝情形；不把 Web/Vue 写法套到 WXML。做/改/review 微信小程序、移动端页面、登录支付、提审发布时加载。',
    whenToUse:
      '新建/修改/评审原生微信小程序、写 WXML/WXSS/页面/组件、接登录/支付、做移动端适配、真机调试、隐私/审核/发布时。',
  },
  {
    file: 'wxa-skills-generate.md',
    name: 'wxa-skills-generate',
    kind: 'mobile',
    description:
      '微信小程序 AI 开发模式生成（Tencent 官方 wxa-skills-generate，MIT，v0.3.0）：分析小程序源码，把页面能力改造成 wx.modelContext 技能分包 skills/（原子接口/按需原子组件 + mcp.json + 配置集成）。先澄清后生成；源码忠实迁移、独立分包、JSAPI 白名单、敏感接口默认不暴露；只负责生成，完成后必须交棒 wxa-skills-validate。',
    whenToUse:
      '把小程序页面能力做成小程序 AI 原子接口/技能分包、生成 skills/ 分包、从源码派生 MCP 工具、补全或修改已有 AI skill 时。',
  },
  {
    file: 'wxa-skills-validate.md',
    name: 'wxa-skills-validate',
    kind: 'mobile',
    description:
      '微信小程序 AI 开发模式校验（Tencent 官方 wxa-skills-validate，MIT，v0.3.0）：对 skills/ 做静态规则 V001–V021 与 preview、真机 execute、原子组件 render 5 项核对，按错误类型就地修复并输出 report/DELIVERY。依赖微信开发者工具 Nightly/AI 开发模式；敏感接口默认跳过执行；不得把静态或编译通过当通过。',
    whenToUse:
      '对小程序 skills/ 产物做校验/跑通/渲染/交付文档、修复校验报错、验证原子接口或组件效果时；wxa-skills-generate 生成完成后。',
  },
  {
    file: 'frontend-design-craft.md',
    name: 'frontend-design-craft',
    kind: 'design',
    description:
      '前端视觉设计与评审：先 brief 与 surface 模式（Persuade/Operate/Read/Experience），再定排版/色彩/布局/动效；覆盖 DESIGN 方向、默认中高密度间距（卡片间距 < 内边距 < 区块间距，反全站大留白）、四态、a11y、响应式、反 AI 味（紫渐变/三卡片/emoji 图标/假数据）、四视口浏览器验收与 P0–P3 评审；功能图标优先 Kubai Icons（联动 kubai-icons）；高保真跨媒介交付联动 huashu-design；不替代代码规范。做/改/评审页面、落地页、后台、设计系统时加载。',
    whenToUse:
      '做/改/评审落地页、产品页、后台、仪表盘、表单、空态/错误态，或需要视觉方向、设计系统、设计质量审查、浏览器验收时。',
  },
  {
    file: 'huashu-design.md',
    name: 'huashu-design',
    kind: 'design',
    description:
      'Huashu Design 高保真设计交付（MIT，v4.1.0）：事实与真实资产先行、三方向真实初稿（六候选收敛三方向）、画面先行、逐屏截图打磨、六维评审；覆盖落地页/原型、原生可编辑PPTX/HTML deck、信息图、小红书、App Store宣传图、动画视频。不是生产Web App/后端；不随包上游脚本/样张；不自动安装/生成/上传/发布。做高保真/花叔设计时加载。',
    whenToUse:
      '做高保真原型/落地页/官网/桌面界面、PPT/PPTX/HTML演示、信息图/长图、小红书图文、App/微信小程序界面原型、App Store宣传图、动画/视频、设计评审；或用户说 huashu/花叔/三方向/工作室级设计时。',
  },
  {
    file: 'kubai-icons.md',
    name: 'kubai-icons',
    kind: 'design',
    description:
      'Kubai Icons 前端功能图标选型与接入（MIT 图标/包，v0.33.1）：layered/duotone/line 三风格，React/Vue/Svelte/Solid/原生/静态接入；先查 catalog 确认名称，装饰/交互 a11y、trigger、reduced-motion、许可边界。已有图标体系沿用，不编造导出、不擅自装依赖/不执行受限 style 引擎；用户要选图标/统一图标库/去 emoji 或做前端功能图标时加载。',
    whenToUse:
      '前端开发需要功能图标、选 icon 库/替换 emoji、统一图标风格；或用户提到 Kubai Icons/icons.kubai.design/kubai-icons-react/vue/svelte/solid/static 时。',
  },
  {
    file: 'software-engineering-process.md',
    name: 'software-engineering-process',
    kind: 'process',
    description:
      '软件工程开发流程自动选择与执行。开工前读项目约束（需求稳定性、合规/安全、合同/交付节奏、团队规模、存量占比、反馈通道），自动选 Waterfall / V-Model / 增量 / 迭代 / Spiral / Scrum / Kanban / XP / DevOps / 混合门禁，并给出节奏、产物、门禁与重选条件；不让用户先选方法论。含流程库、场景模板、DoR/DoD、证据/审查/交付纪律与反模式。',
    whenToUse:
      '开始新项目/新模块/大改动、需要排期与拆分、用户问「用什么开发流程」，或现有流程明显不适配时。',
  },
  {
    file: 'engineering-discipline.md',
    name: 'engineering-discipline',
    kind: 'process',
    description:
      '工程纪律：用设计树澄清需求、维护 GLOSSARY/ADR、写 spec 与垂直切片 tickets、TDD（公共 seam、红绿循环、反实现耦合）、难 bug 诊断（紧反馈回路）、双轴代码评审（Standards/Spec）、PR 证据与交接；用户说 grill/澄清/拆 tickets/先写测试/诊断/review 时也加载。不依赖外部 issue tracker 或 Claude 插件。',
    whenToUse:
      '需求/术语不清、要写规格或拆任务、做 TDD、排查难 bug、评审分支/PR、做研究或交接，以及用户使用 grill/grilling/tickets/TDD/diagnose/code review/handoff 等说法时。',
  },
  {
    file: 'ponytail.md',
    name: 'ponytail',
    kind: 'standards',
    description:
      'Ponytail 极简交付/资深开发者模式（MIT）：最小完整改动（需要存在→复用→标准库→已有依赖→一行→最小代码）、lite/full/ultra、shortcut 债务、关联代码的 review/全仓 audit、显式授权的 task-to-pr。极简不削减校验/安全/错误处理/测试；review 强调具体案例与未检查范围。用户说 ponytail/be lazy/YAGNI/过度设计/精简/review/audit/debt 时加载。',
    whenToUse:
      '要求最简方案、YAGNI、删臃肿/少写代码、选依赖；或按 Ponytail 做质量评审、全仓审计、shortcut 债务清点、显式授权的任务到 PR 流程时。',
  },
  {
    file: 'software-architecture.md',
    name: 'software-architecture',
    kind: 'architecture',
    description:
      '技术栈无关的软件架构：需求/质量属性、模块边界与深模块、单体/服务取舍、API/事件契约、数据所有权与一致性、可靠性/可观测性、安全、CI/CD 与演进。Java/Spring/Python/Vue/小程序等专项按项目联动，不强制。新建系统/模块、设计接口/数据、架构评审或技术选型时加载。',
    whenToUse:
      '新建系统/模块、拆模块/服务、设计 API/数据模型、讨论一致性/事务/可靠性/安全/部署、架构评审或写 ADR 时。',
  },
  {
    file: 'agentic-engineering.md',
    name: 'agentic-engineering',
    kind: 'process',
    description:
      'AI 辅助工程：写短而可执行的 AGENTS.md、上下文/记忆管理、技能与命令设计、子代理/并行编排、MCP/工具最小权限、计划→执行→验证、跨模型审查。适配 DSH，不依赖 Claude Code 专属设置/命令；也适用于非 Spring/Vue 的技术栈。配置 agent、长任务、上下文过长或需要多代理时加载。',
    whenToUse:
      '配置 AGENTS.md/技能/子代理/MCP、规划多阶段任务、管理长会话/上下文、让多个 agent 并行审查、设计 AI 开发流程时。',
  },
  {
    file: 'security-assistant.md',
    name: 'security-assistant',
    kind: 'security',
    description:
      '项目安全助手（Trivy 驱动）：扫描依赖/容器镜像/IaC/K8s 的漏洞、泄露密钥、错误配置、许可证；SBOM、CI 安全门禁、漏洞分诊/修复/重扫/豁免与离线场景。只做发现、证据和修复建议，不自动安装/升级/提交。用户说安全扫描、Trivy、扫依赖/镜像/密钥时加载。',
    whenToUse:
      '依赖/容器镜像/IaC/K8s/仓库安全扫描、密钥泄露、许可证风险、SBOM、PR 安全门禁、漏洞分诊/修复/豁免或用户提到 Trivy/安全助手时。',
  },
  {
    file: 'fullstack-monolith-dev.md',
    name: 'fullstack-monolith-dev',
    kind: 'fullstack',
    description:
      '单体全栈项目的开发规范：Vue + TypeScript + Vite + Pinia 前端，Spring Boot + JDK + MyBatis-Plus + Sa-Token 后端（框架与 JDK 版本按项目，不硬绑）。当要新建或修改单体全栈项目、需要统一技术栈与结构、四套环境、RBAC 权限、统一返回体、DEV.md/DESIGN.md 双文档同步时加载；开工前联动 software-engineering-process 自动选流程。编码细节联动 alibaba-java-standards / spring-boot-engineering / f2e-spec / vue3-engineering / frontend-design-craft。',
    whenToUse:
      '用户要做单体全栈项目、加接口、加页面，或要求「按规范」交付代码与文档时。',
  },
  {
    file: 'fullstack-monolith-debug.md',
    name: 'fullstack-monolith-debug',
    kind: 'fullstack',
    description:
      '单体全栈项目的问题排查规范：先复现再定位、分层排除、按 traceId 读日志、一次只改一处、排查记录写进 DEV.md。当用户报「接口 500/401/403/404」「数据不一致」「查询慢」「连不上中间件」等单体应用故障时加载。修复代码同样受 P0 红线约束。',
    whenToUse:
      '排查单体应用的线上/测试环境故障，或需要一套不瞎改的定位流程时。',
  },
  {
    file: 'fullstack-microservice-dev.md',
    name: 'fullstack-microservice-dev',
    kind: 'fullstack',
    description:
      '微服务项目的开发规范：Spring Cloud Alibaba（Nacos 注册与配置 / Gateway / OpenFeign / Sentinel / Seata）+ Maven 多模块，含服务拆分、端口分配、Feign 契约放 api 模块、网关动态路由、traceId 透传、每服务独立库；技术版本以项目 POM/BOM 为准，不硬绑。当要新建或扩展 Spring Cloud 微服务项目时加载；开工前联动 software-engineering-process 自动选流程。编码细节联动 alibaba-java-standards / spring-boot-engineering / f2e-spec / vue3-engineering / frontend-design-craft。',
    whenToUse:
      '用户要做微服务架构项目，或要在既有微服务里加服务、加接口、配网关路由时。',
  },
  {
    file: 'fullstack-microservice-debug.md',
    name: 'fullstack-microservice-debug',
    kind: 'fullstack',
    description:
      '微服务项目的问题排查规范：先确认请求走到哪个服务，再按网关→注册中心→目标服务→下游→中间件顺序排除；覆盖 Nacos 注册失败、网关 404、Feign 超时与 fallback 吞异常、Sentinel 熔断、Seata 不回滚、MQ 堆积等故障模式。排微服务故障时加载。修复代码同样受 P0 红线约束。',
    whenToUse:
      '排查微服务链路问题、跨服务调用异常、配置不生效、分布式事务异常时。',
  },
];

/** 硬依赖 skills 服务；服务不在时不激活，而不是静默不生效 */
const inject = ['skills'];

function apply(ctx, config) {
  config = config && typeof config === 'object' ? config : {};
  const known = new Set(SKILLS.map((spec) => spec.name));

  function normalizeList(value, label) {
    if (value === undefined) return new Set();
    if (!Array.isArray(value)) {
      ctx.logger?.warn?.(`[dsh-agent-prompts] ${label} 必须是字符串数组，已忽略`);
      return new Set();
    }
    const result = new Set();
    for (const item of value) {
      if (typeof item !== 'string' || item.trim() === '') {
        ctx.logger?.warn?.(`[dsh-agent-prompts] 忽略 ${label} 中的非字符串/空值`);
        continue;
      }
      if (result.has(item)) {
        ctx.logger?.warn?.(`[dsh-agent-prompts] ${label} 中重复的 ${item}，已去重`);
        continue;
      }
      result.add(item);
      if (!known.has(item)) {
        ctx.logger?.warn?.(`[dsh-agent-prompts] 配置里的技能名不存在：${item}`);
      }
    }
    return result;
  }

  const only = normalizeList(config.only, 'only');
  const disabled = normalizeList(config.disabled, 'disabled');
  for (const name of only) {
    if (disabled.has(name)) {
      ctx.logger?.warn?.(`[dsh-agent-prompts] ${name} 同时在 only/disabled 中，only 优先`);
      disabled.delete(name);
    }
  }

  const disposers = [];
  for (const spec of SKILLS) {
    if (only.size > 0 && !only.has(spec.name)) continue;
    if (disabled.has(spec.name)) continue;
    let content;
    try {
      content = readFileSync(join(SKILL_DIR, spec.file), 'utf8');
    } catch (err) {
      ctx.logger?.warn?.(
        `[dsh-agent-prompts] 跳过技能 ${spec.name}：读取 ${spec.file} 失败（${err.message}）`,
      );
      continue;
    }

    const resourcePath = join(PACKAGE_ROOT, 'resources');
    let resourceBase;
    try {
      if (!existsSync(resourcePath) || !statSync(resourcePath).isDirectory()) {
        throw new Error('资源目录不存在');
      }
      resourceBase = { kind: 'directory', path: resourcePath };
    } catch (err) {
      ctx.logger?.warn?.(
        `[dsh-agent-prompts] 技能 ${spec.name} 的资源目录不可用（resources: ${err.message}），将只加载正文`,
      );
    }

    disposers.push(
      ctx.skills.register({
        name: spec.name,
        description: spec.description,
        whenToUse: spec.whenToUse,
        content,
        source: 'bundled',
        invocation: { modelInvocable: true, userInvocable: true },
        ...(resourceBase ? { resourceBase } : {}),
        metadata: {
          pack: 'dsh-agent-prompts',
          file: spec.file,
          kind: spec.kind,
          resources: 'resources',
        },
      }),
    );
  }

  return () => {
    for (const dispose of disposers) {
      try {
        dispose();
      } catch {
        // 卸载阶段的清理失败不应阻断其余技能注销
      }
    }
    disposers.length = 0;
  };
}

const name = 'dsh-agent-prompts';

export { apply, inject, name, SKILLS };

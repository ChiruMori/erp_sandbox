# 经营模拟沙盘系统

测试账号

- test@example.com
- password123

## 功能说明

参考 [PRD](./PRD.md) 文档。

## 使用说明

### 测试启动

```bash
pnpm install
pnpm dev
```

### 构建项目

```bash
pnpm build
```

注：项目提供的 docker 指令基本都经过测试并验证可用，可以使用 docker-compose 方式进行部署。

## AI 过程

本项目99%部分代码、文档（含 PRD）均由 AI 辅助生成，基本过程如下：

1. 使用 AI Agent 详细沟通需求，并输出明细 PRD
2. 准备好开发环境，安装包必要的依赖，如 React、Vite、TypeScript、Ant Design 等
3. 在 VSCode 中使用 Github Copilot，配合 Claude Sonnect4 进行代码编写。
   1. 说明我们项目在使用的开发环境情况（pnpm, UI 库, 语言环境等）
   2. 场景模拟，将 AI 带入项目开发环境中去，让其理解潜在的需求（我们只需要一个原型，又要为以后的后端接入流出接口等）
   3. 由 Agent 全盘负责项目框架，在过程中通过反馈给予必要的指导
   4. AI 完成一版后，进行功能审查，并整理好后，配合模拟的场景、角色反馈给 AI 完成迭代
   5. 重复此过程，包括部署脚本在内的一切内容均由 AI 主导完成，人工仅做必要的校验和把控
4. 部署、交付演示
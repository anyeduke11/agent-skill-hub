# Agent Skill Hub

AI Agent 技能管理中心与工作流可视化平台

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 部署

```bash
# 本地测试 Edge Functions
edgeone pages dev

# 部署到 EdgeOne Pages
edgeone pages deploy -n agent-skill-hub
```

## 项目结构

```
agent-skill-hub/
├── src/                  # 前端源码
│   ├── components/       # React 组件
│   ├── pages/            # 页面组件
│   ├── types/            # TypeScript 类型定义
│   └── App.tsx          # 主应用
├── edge-functions/       # Edge Functions (轻量 API)
├── cloud-functions/      # Cloud Functions (复杂工作流)
└── edgeone.json         # EdgeOne Pages 配置
```

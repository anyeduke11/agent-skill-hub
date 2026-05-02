---
name: agent-skill-hub-quickstart
description: >-
  Quick Start Guide for Agent Skill Hub - 快速在 EdgeOne Pages 上启动 AI Agent 技能管理中心项目。
  当用户说"快速开始"、"快速启动"、"怎么开始"时触发。
metadata:
  author: workbuddy
  version: "1.0.0"
---

# Agent Skill Hub 快速开始

## 30 分钟快速部署

### Step 1: 环境准备 (2分钟)

```bash
# 检查 Node.js 版本
node -v  # 需要 >= 16

# 安装 EdgeOne CLI
npm install -g edgeone@latest

# 验证安装
edgeone -v
```

### Step 2: 项目初始化 (3分钟)

有两种方式：

**方式 A: 使用模板**

```bash
npx degit TencentEdgeOne/agent-skill-hub-template agent-skill-hub
cd agent-skill-hub
npm install
```

**方式 B: 从零开始**

```bash
# 创建项目目录
mkdir agent-skill-hub && cd agent-skill-hub

# 初始化 Vite + React + TypeScript
npm create vite@latest . -- --template react-ts
npm install

# 安装依赖
npm install @xyflow/react @dnd-kit/core @dnd-kit/sortable
npm install lucide-react framer-motion
npm install tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Step 3: 配置 Tailwind (2分钟)

```javascript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coding: {
          DEFAULT: 'rgb(262 83% 58%)',
          light: 'rgb(238 237 254)',
        },
        writing: {
          DEFAULT: 'rgb(330 81% 60%)',
          light: 'rgb(251 234 240)',
        },
        research: {
          DEFAULT: 'rgb(199 89% 48%)',
          light: 'rgb(230 241 251)',
        },
        // ... 其他分类
      },
    },
  },
  plugins: [],
}
```

### Step 4: 复制 Skill 代码 (10分钟)

从 `agent-skill-hub/SKILL.md` 复制核心代码：

1. **组件** → `src/components/`
   - `SkillCard.tsx`
   - `WorkflowCanvas.tsx`
   - `AgentNode.tsx`
   - `Layout/Header.tsx`

2. **页面** → `src/pages/`
   - `Home.tsx`
   - `WorkflowEditor.tsx`
   - `Profile.tsx`

3. **类型** → `src/types/`
   - `skill.ts`
   - `workflow.ts`
   - `agent.ts`

### Step 5: 启用 KV 存储 (5分钟)

1. 登录 [EdgeOne Pages 控制台](https://console.cloud.tencent.com/edgeone/pages)
2. 进入 **KV Storage** → **创建命名空间**
3. 命名为 `skill-hub-storage`
4. 绑定到你的项目
5. 设置变量名为 `my_kv`

### Step 6: 本地测试 (5分钟)

```bash
# 链接项目 (需要先在控制台创建项目)
edgeone pages link

# 启动开发服务器
edgeone pages dev
```

访问 `http://localhost:8088`，你应该能看到：
- ✅ 首页显示技能卡片
- ✅ 可以创建/编辑技能
- ✅ 工作流编辑器可拖拽

### Step 7: 部署上线 (3分钟)

```bash
# 部署
edgeone pages deploy -n your-name-skill-hub
```

部署成功后会返回访问 URL，例如：
```
✅ Deployment complete!
Access URL: https://your-name-skill-hub.edgeone.cool
```

## 常见问题

### Q: 本地 KV 操作失败

```bash
# 确保已链接项目
edgeone pages link

# 检查 KV 是否绑定
edgeone pages env pull
```

### Q: Edge Functions 无法访问 KV

```javascript
// 错误写法 ❌
export function onRequest(context) {
  const data = await context.env.KV.get('key');
}

// 正确写法 ✅
export function onRequest(context) {
  const data = await my_kv.get('key'); // my_kv 是全局变量
}
```

### Q: 工作流节点拖拽不工作

确保安装了必要的依赖：

```bash
npm install @xyflow/react
```

### Q: 部署后样式异常

检查 `edgeone.json` 是否正确配置：

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

## 下一步

1. **添加示例数据** - 在 KV 中创建几个示例技能
2. **自定义 Agent** - 编辑 `references/agent-orchestration.md`
3. **扩展功能** - 添加 WebSocket 实时协作

## 参考链接

- [EdgeOne Pages 官网](https://pages.edgeone.ai/)
- [Edge Functions 文档](/skills/edgeone-pages-dev/references/edge-functions.md)
- [KV Storage 文档](/skills/edgeone-pages-dev/references/kv-storage.md)
- [React Flow 文档](https://reactflow.dev/)
- [shadcn/ui 组件库](https://ui.shadcn.com/)

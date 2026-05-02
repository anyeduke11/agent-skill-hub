---
name: agent-skill-hub
description: >-
  Build an AI Agent Skill Hub website on EdgeOne Pages — a platform for managing, discovering, and
  visualizing personal skills with an Agent联动 (agent orchestration) workflow canvas.

  Use this skill when the user wants to:
  - "Build an agent skill hub", "create a skill marketplace", "make an AI skill portal"
  - "Manage personal skills", "organize agent capabilities", "skill dashboard"
  - "Visualize agent workflows", "show agent orchestration", "agent联动可视化"
  - "Create a skill gallery", "build agent showcase", "skill portfolio website"
  - Reference moxt.ai, agentOS, or similar agent-centric platforms

  Do NOT trigger for:
  - Generic landing pages without agent/skill concepts
  - E-commerce sites
  - Deployment-only tasks (use edgeone-pages-deploy instead)
metadata:
  author: workbuddy-contributor
  version: "1.0.0"
  tags:
    - agent
    - skill-management
    - ai-hub
    - workflow-visualization
    - edgeone-pages
---

# Agent Skill Hub — AI 技能中心构建指南

在 EdgeOne Pages 上构建一个 AI Agent 技能管理中心，可视化展示个人技能与 Agent 联动流程。

## ⛔ Critical Rules (never skip)

1. **Skill 数据存储优先使用 KV Storage** — 技能列表、用户配置适合用 KV 存储，边缘读取快
2. **Agent 联动流程使用 Node.js Cloud Functions** — 需要 Express 处理复杂工作流
3. **Workflow 可视化用 D3.js 或 Mermaid.js** — 前端渲染工作流图
4. **每个 Skill 卡片必须有可视化预览** — 用 SVG 图标或徽章展示技能类型
5. **部署前必须完成本地验证** — `edgeone pages dev` 测试所有 API

---

## 🎯 Project Concept

**灵感来源**: Moxt.ai — AI 原生工作空间，让 Agent 之间协作共享

**核心价值**:
- 🧠 **Skill 管理** — 展示、管理、同步个人 AI 技能
- 🔗 **Agent 联动** — 可视化工作流，打通多个 Agent 的协作流程
- 📊 **能力看板** — 直观展示技能矩阵与 Agent 关系图
- 🚀 **一键部署** — 部署到 EdgeOne Pages，全球加速访问

---

## 🏗️ Tech Stack

```yaml
Frontend:
  - React 18 + Vite
  - TypeScript
  - Tailwind CSS
  - shadcn/ui components
  - @dnd-kit (拖拽排序)
  - @xyflow/react (流程图可视化)
  - lucide-react (图标)
  - framer-motion (动画)

Backend:
  - Edge Functions (轻量 API)
  - Node.js Cloud Functions (复杂工作流)
  - KV Storage (技能数据持久化)

Deploy:
  - EdgeOne Pages
  - edgeone-pages-deploy skill
```

---

## 📁 Project Structure

```
agent-skill-hub/
├── public/
│   ├── icons/                    # 技能图标
│   └── images/                   # 示例图片
├── src/
│   ├── components/
│   │   ├── SkillCard.tsx         # 技能卡片
│   │   ├── SkillCategory.tsx     # 技能分类
│   │   ├── WorkflowCanvas.tsx    # 工作流画布
│   │   ├── AgentNode.tsx         # Agent 节点
│   │   ├── SkillBadge.tsx        # 技能徽章
│   │   ├── SearchBar.tsx         # 搜索栏
│   │   └── Layout/
│   │       ├── Header.tsx
│   │       ├── Sidebar.tsx
│   │       └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx              # 首页/技能广场
│   │   ├── SkillDetail.tsx       # 技能详情
│   │   ├── WorkflowEditor.tsx     # 工作流编辑器
│   │   └── Profile.tsx           # 个人中心
│   ├── hooks/
│   │   ├── useSkills.ts
│   │   ├── useWorkflow.ts
│   │   └── useAgentSync.ts
│   ├── types/
│   │   ├── skill.ts
│   │   ├── workflow.ts
│   │   └── agent.ts
│   └── lib/
│       ├── api.ts                # API 客户端
│       └── constants.ts
├── edge-functions/
│   ├── api/
│   │   ├── skills/
│   │   │   ├── index.js          # GET /api/skills
│   │   │   ├── [id].js           # GET/DELETE /api/skills/:id
│   │   │   └── category/
│   │   │       └── [category].js # GET /api/skills/category/:category
│   │   ├── workflows/
│   │   │   ├── index.js          # GET /api/workflows
│   │   │   └── [id].js           # GET/POST/PUT/DELETE
│   │   └── agent-sync/
│   │       └── index.js          # POST /api/agent-sync (同步技能)
│   └── api/health.js             # 健康检查
├── cloud-functions/
│   ├── api/
│   │   └── workflow-executor/
│   │       └── [[default]].js    # Express — 工作流执行引擎
│   └── websocket/
│       └── ws.js                 # WebSocket — 实时工作流状态
├── edgeone.json
└── package.json
```

---

## 💾 Data Models

### Skill (技能)

```typescript
interface Skill {
  id: string;                    // 唯一标识
  name: string;                  // 技能名称
  nameEn: string;                // 英文名
  description: string;           // 详细描述
  category: SkillCategory;        // 分类
  tags: string[];                // 标签
  icon: string;                  // 图标名称
  color: string;                 // 主题色
  agent: string;                 // 所属 Agent
  capabilities: string[];        // 能力列表
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
}

type SkillCategory =
  | 'coding'           // 编程开发
  | 'writing'          // 写作创作
  | 'research'         // 调研分析
  | 'design'           // 设计创意
  | 'data'             // 数据处理
  | 'communication'     // 沟通协作
  | 'automation'       // 自动化流程
  | 'integration';      // 系统集成
```

### Workflow (工作流)

```typescript
interface Workflow {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  owner: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

interface WorkflowNode {
  id: string;
  type: 'agent' | 'skill' | 'condition' | 'output';
  position: { x: number; y: number };
  data: {
    label: string;
    icon?: string;
    color?: string;
    config?: Record<string, any>;
  };
}

interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  type?: 'default' | 'conditional';
}
```

---

## 🎨 Design System

### Color Palette

```css
:root {
  /* 主色调 */
  --primary: 240 99% 50%;           /* 科技蓝 */
  --primary-foreground: 0 0% 100%;

  /* 分类色彩 */
  --coding: 262 83% 58%;            /* 紫色 - 编程 */
  --writing: 330 81% 60%;           /* 粉色 - 写作 */
  --research: 199 89% 48%;          /* 青色 - 调研 */
  --design: 280 85% 60%;            /* 紫色 - 设计 */
  --data: 142 71% 45%;             /* 绿色 - 数据 */
  --communication: 25 95% 53%;      /* 橙色 - 沟通 */
  --automation: 220 90% 55%;        /* 蓝色 - 自动化 */
  --integration: 340 82% 50%;      /* 红色 - 集成 */

  /* 背景色 */
  --background: 220 20% 98%;
  --card: 0 0% 100%;
  --muted: 220 14% 96%;

  /* 文字色 */
  --foreground: 222 47% 11%;
  --muted-foreground: 215 16% 47%;

  /* 边框 */
  --border: 220 13% 91%;
  --radius: 12px;
}
```

### Skill Card Design

```tsx
// src/components/SkillCard.tsx

interface SkillCardProps {
  skill: Skill;
  onEdit?: () => void;
  onDelete?: () => void;
  onViewWorkflow?: () => void;
}

export function SkillCard({ skill, onEdit, onDelete, onViewWorkflow }: SkillCardProps) {
  const categoryColors = {
    coding: 'bg-purple-100 text-purple-700',
    writing: 'bg-pink-100 text-pink-700',
    research: 'bg-cyan-100 text-cyan-700',
    design: 'bg-violet-100 text-violet-700',
    data: 'bg-green-100 text-green-700',
    communication: 'bg-orange-100 text-orange-700',
    automation: 'bg-blue-100 text-blue-700',
    integration: 'bg-red-100 text-red-700',
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: skill.color + '20' }}
            >
              {getSkillIcon(skill.icon)}
            </div>
            <div>
              <h3 className="font-semibold text-lg">{skill.name}</h3>
              <p className="text-sm text-muted-foreground">{skill.nameEn}</p>
            </div>
          </div>
          <Badge className={categoryColors[skill.category]}>
            {skill.category}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {skill.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {skill.capabilities.slice(0, 3).map((cap) => (
            <span
              key={cap}
              className="px-2 py-1 text-xs rounded-md bg-muted"
            >
              {cap}
            </span>
          ))}
          {skill.capabilities.length > 3 && (
            <span className="px-2 py-1 text-xs rounded-md bg-muted">
              +{skill.capabilities.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Agent: {skill.agent}</span>
          <span>•</span>
          <span>{formatDate(skill.updatedAt)}</span>
        </div>
      </CardContent>

      <CardFooter className="pt-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onEdit}>
            <Edit className="w-4 h-4 mr-1" />
            编辑
          </Button>
          <Button variant="outline" size="sm" onClick={onViewWorkflow}>
            <Workflow className="w-4 h-4 mr-1" />
            联动
          </Button>
          <Button variant="ghost" size="sm" onClick={onDelete}>
            <Trash className="w-4 h-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
```

---

## 🔗 Workflow Canvas (工作流画布)

### 使用 @xyflow/react 构建可视化工作流

```tsx
// src/pages/WorkflowEditor.tsx

import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Node,
  Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { AgentNode } from '@/components/AgentNode';
import { SkillNode } from '@/components/SkillNode';
import { ConditionNode } from '@/components/ConditionNode';

const nodeTypes = {
  agent: AgentNode,
  skill: SkillNode,
  condition: ConditionNode,
};

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'agent',
    position: { x: 250, y: 0 },
    data: { label: 'Research Agent', icon: '🔍', color: '#6366f1' },
  },
  {
    id: '2',
    type: 'skill',
    position: { x: 100, y: 150 },
    data: { label: 'Web Search', icon: '🌐', color: '#10b981' },
  },
  {
    id: '3',
    type: 'skill',
    position: { x: 400, y: 150 },
    data: { label: 'Data Analysis', icon: '📊', color: '#f59e0b' },
  },
  {
    id: '4',
    type: 'condition',
    position: { x: 250, y: 300 },
    data: { label: 'Result Valid?', icon: '❓' },
  },
  {
    id: '5',
    type: 'agent',
    position: { x: 250, y: 450 },
    data: { label: 'Writer Agent', icon: '✍️', color: '#ec4899' },
  },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', label: '搜索' },
  { id: 'e1-3', source: '1', target: '3', label: '分析' },
  { id: 'e2-4', source: '2', target: '4' },
  { id: 'e3-4', source: '3', target: '4' },
  { id: 'e4-5', source: '4', target: '5', label: '是' },
];

export function WorkflowEditor() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = (params: Connection) => {
    setEdges((eds) => addEdge({ ...params, animated: true }, eds));
  };

  return (
    <div className="h-[600px] w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <MiniMap
          nodeColor={(node) => (node.data as any).color || '#999'}
          maskColor="rgb(240, 240, 240, 0.8)"
        />
        <Background color="#aaa" gap={16} />
      </ReactFlow>
    </div>
  );
}
```

### Agent 节点组件

```tsx
// src/components/AgentNode.tsx

import { Handle, Position, NodeProps } from '@xyflow/react';

interface AgentNodeData {
  label: string;
  icon: string;
  color: string;
}

export function AgentNode({ data }: NodeProps) {
  const nodeData = data as AgentNodeData;

  return (
    <div
      className="px-4 py-3 rounded-xl shadow-lg border-2 min-w-[150px]"
      style={{
        backgroundColor: 'white',
        borderColor: nodeData.color,
      }}
    >
      <Handle type="target" position={Position.Top} />

      <div className="flex items-center gap-2">
        <span className="text-2xl">{nodeData.icon}</span>
        <div>
          <div className="font-semibold text-sm">{nodeData.label}</div>
          <div className="text-xs text-muted-foreground">Agent</div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
```

---

## 🔌 API Design

### Edge Functions (轻量 API)

```javascript
// edge-functions/api/skills/index.js

export async function onRequestGet(context) {
  // 从 KV 读取所有技能
  const result = await my_kv.list({ prefix: 'skill:', limit: 256 });
  const skills = await Promise.all(
    result.keys.map(async (key) => {
      const skill = await my_kv.get(key.name, 'json');
      return skill;
    })
  );

  return new Response(JSON.stringify({ skills }), {
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function onRequestPost(context) {
  const skill = await context.request.json();

  // 验证必填字段
  if (!skill.name || !skill.category) {
    return new Response(
      JSON.stringify({ error: 'Missing required fields' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // 生成 ID 并保存
  const id = `skill:${Date.now()}-${Math.random().toString(36).slice(2)}`;
  skill.id = id;
  skill.createdAt = new Date().toISOString();
  skill.updatedAt = skill.createdAt;

  await my_kv.put(id, JSON.stringify(skill));

  return new Response(JSON.stringify({ skill }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
}
```

### Node.js Cloud Functions (工作流执行)

```javascript
// cloud-functions/api/workflow-executor/[[default]].js

import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const app = express();
app.use(express.json());

// 执行工作流
app.post('/execute', async (req, res) => {
  const { workflowId, input, nodes, edges } = req.body;

  const executionId = uuidv4();
  const results = [];
  const visited = new Set();

  // 拓扑排序执行节点
  const sortedNodes = topologicalSort(nodes, edges);

  for (const node of sortedNodes) {
    if (visited.has(node.id)) continue;
    visited.add(node.id);

    const result = await executeNode(node, { input, results });
    results.push({ nodeId: node.id, result });

    // 检查条件节点
    if (node.type === 'condition') {
      const shouldContinue = evaluateCondition(node, result);
      if (!shouldContinue) break;
    }
  }

  res.json({ executionId, results, status: 'completed' });
});

// 获取执行状态
app.get('/status/:executionId', (req, res) => {
  const status = getExecutionStatus(req.params.executionId);
  res.json(status);
});

export default app;
```

---

## 📱 Page Layouts

### 首页 - 技能广场 (Skill Gallery)

```
┌─────────────────────────────────────────────────────────────┐
│  🔗 Agent Skill Hub           🔍 搜索...   + 新建技能     │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Hero: "管理你的 AI 技能，打通 Agent 协作流程"        │   │
│  │  [开始使用] [查看示例工作流]                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  分类筛选: [全部] [编程] [写作] [调研] [设计] [数据]...     │
│                                                             │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐               │
│  │ 🔧     │ │ ✍️     │ │ 🔍     │ │ 🎨     │               │
│  │ 编程    │ │ 写作    │ │ 调研    │ │ 设计    │               │
│  │ 12个   │ │ 8个    │ │ 6个    │ │ 4个    │               │
│  └────────┘ └────────┘ └────────┘ └────────┘               │
│                                                             │
│  技能卡片网格 (响应式 1/2/3/4 列)                            │
│  ┌──────────────────┐ ┌──────────────────┐                  │
│  │ 🧠 智能编码助手   │ │ 📝 文章生成器    │                  │
│  │ coding | Claude │ │ writing | GPT-4  │                  │
│  │ 代码审查/优化... │ │ 博客/报告/文案... │                  │
│  └──────────────────┘ └──────────────────┘                  │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  📊 Agent 联动看板                                    │   │
│  │  [可视化工作流图 - 展示 Agent 之间的关系]              │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 工作流编辑器页面

```
┌─────────────────────────────────────────────────────────────┐
│  ← 返回  |  编辑工作流: 研究报告生成  |  [保存] [执行]      │
├──────────┬──────────────────────────────────────────────────┤
│  节点库   │                                                   │
│  ┌──────┐│          ┌─────────┐                              │
│  │Agent ││          │Research │                              │
│  │研究助理││          │  Agent  │                              │
│  └──────┘│          └────┬────┘                              │
│  ┌──────┐│               │                                    │
│  │Skill ││    ┌────────┴────────┐                            │
│  │搜索   ││    ▼                 ▼                            │
│  └──────┘│ ┌────────┐       ┌────────┐                      │
│  ┌──────┐│ │Web搜索 │       │数据分析│                      │
│  │Cond. ││ └────────┘       └────┬───┘                      │
│  │条件   ││                      │                            │
│  └──────┘│               ┌──────┴─────┐                      │
│          │               │  Writer    │                      │
│          │               │  Agent     │                      │
│          │               └────────────┘                      │
├──────────┴──────────────────────────────────────────────────┤
│  属性面板: Research Agent                                    │
│  Model: [Claude 3.5 ▼]  Temperature: [0.7 ────●───]        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Deployment

参考 `edgeone-pages-deploy` skill 进行部署：

```bash
# 1. 安装依赖
npm install

# 2. 本地开发测试
edgeone pages dev

# 3. 本地测试后部署
edgeone pages deploy -n agent-skill-hub
```

### 环境变量

在 EdgeOne Pages 控制台设置：

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `KV_NAMESPACE` | KV 存储命名空间 | `skill-hub-storage` |
| `WORKFLOW_MAX_NODES` | 工作流最大节点数 | `50` |
| `DEFAULT_AGENT` | 默认 Agent | `Claude` |

---

## ✅ Quality Checklist

部署前检查：

- [ ] 所有 API 端点在本地测试通过
- [ ] 技能卡片在多端（375px / 768px / 1024px / 1440px）显示正常
- [ ] 工作流画布拖拽流畅
- [ ] KV 读写操作正确
- [ ] 部署后控制台无报错
- [ ] 完整 URL 可访问（含 query params）

---

## 📚 References

- [Edge Functions](/skills/edgeone-pages-dev/references/edge-functions.md)
- [KV Storage](/skills/edgeone-pages-dev/references/kv-storage.md)
- [Node.js Functions](/skills/edgeone-pages-dev/references/node-functions.md)
- [EdgeOne CLI](https://github.com/TencentEdgeOne/edgeone-cli)
- [@xyflow/react](https://reactflow.dev/)
- [shadcn/ui](https://ui.shadcn.com/)

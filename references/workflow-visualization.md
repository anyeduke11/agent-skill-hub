# 工作流可视化参考

本文档描述如何在 Agent Skill Hub 中实现工作流可视化功能。

## 技术选型

| 方案 | 库 | 适用场景 |
|------|-----|---------|
| **React Flow** | `@xyflow/react` | 推荐，React 项目，完整功能 |
| **D3.js** | `d3` | 自定义程度高，学习成本大 |
| **Mermaid.js** | `mermaid` | 简单流程图，无需交互 |

**推荐使用 React Flow**，原因：
- 专为 React 设计，TypeScript 支持好
- 内置拖拽、缩放、连线、迷你地图
- 社区活跃，文档完善
- 支持自定义节点类型

## React Flow 快速上手

### 安装

```bash
npm install @xyflow/react
```

### 基础用法

```tsx
import { ReactFlow } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

function WorkflowCanvas() {
  return (
    <div style={{ height: 500 }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
      />
    </div>
  );
}
```

## 节点类型

### Agent 节点

```tsx
import { Handle, Position, NodeProps } from '@xyflow/react';

export function AgentNode({ data }: NodeProps) {
  return (
    <div className="agent-node">
      <Handle type="target" position={Position.Top} />
      <div className="flex items-center gap-2">
        <span className="text-2xl">{data.icon}</span>
        <div>
          <div className="font-semibold">{data.label}</div>
          <div className="text-xs opacity-70">Agent</div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
```

### Skill 节点

```tsx
export function SkillNode({ data }: NodeProps) {
  return (
    <div className="skill-node" style={{ borderColor: data.color }}>
      <Handle type="target" position={Position.Top} />
      <div className="p-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">{data.icon}</span>
          <span className="font-medium">{data.label}</span>
        </div>
        <div className="text-xs opacity-70">{data.category}</div>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
```

### 条件节点

```tsx
export function ConditionNode({ data }: NodeProps) {
  return (
    <div className="condition-node">
      <Handle type="target" position={Position.Top} />
      <div className="px-4 py-2 text-center">
        <div className="text-lg mb-1">❓</div>
        <div className="font-medium text-sm">{data.label}</div>
      </div>
      {/* 两个输出 */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="yes"
        style={{ left: '30%' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="no"
        style={{ left: '70%' }}
      />
    </div>
  );
}
```

## 连线样式

### 普通连线

```javascript
const edges = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    label: '执行',
    style: { stroke: '#6366f1', strokeWidth: 2 },
    labelStyle: { fill: '#6366f1' },
    labelBgStyle: { fill: '#fff' },
  },
];
```

### 动画连线

```javascript
const edges = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    animated: true,  // 添加流动动画
    style: { stroke: '#10b981' },
  },
];
```

### 条件连线

```javascript
const edges = [
  {
    id: 'e4-yes',
    source: '4',
    target: '5',
    sourceHandle: 'yes',  // 连接到条件节点的"是"输出
    label: '是',
    style: { stroke: '#10b981' },
  },
  {
    id: 'e4-no',
    source: '4',
    target: '6',
    sourceHandle: 'no',   // 连接到条件节点的"否"输出
    label: '否',
    style: { stroke: '#ef4444' },
  },
];
```

## 布局算法

### 自动布局

使用 `dagre` 库实现自动布局：

```bash
npm install @dagrejs/dagre
```

```javascript
import dagre from '@dagrejs/dagre';

function getLayoutedElements(nodes, edges) {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  dagreGraph.setGraph({
    rankdir: 'TB',  // 从上到下
    nodesep: 50,
    ranksep: 80,
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: 150, height: 50 });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - 75,
        y: nodeWithPosition.y - 25,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}
```

## 状态管理

### 使用 Zustand

```tsx
import { create } from 'zustand';

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (type: string, position: XYPosition) => void;
  updateNodeData: (id: string, data: any) => void;
  deleteNode: (id: string) => void;
  setSelectedNode: (node: Node | null) => void;
}

export const useWorkflowStore = create<WorkflowState>((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, []) });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, []) });
  },

  onConnect: (connection) => {
    set({ edges: addEdge(connection, []) });
  },

  addNode: (type, position) => {
    const newNode = {
      id: `${type}-${Date.now()}`,
      type,
      position,
      data: { label: `${type} Node` },
    };
    set((state) => ({ nodes: [...state.nodes, newNode] }));
  },

  updateNodeData: (id, data) => {
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...data } } : node
      ),
    }));
  },

  deleteNode: (id) => {
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== id),
      edges: state.edges.filter(
        (edge) => edge.source !== id && edge.target !== id
      ),
    }));
  },

  setSelectedNode: (node) => {
    set({ selectedNode: node });
  },
}));
```

## 持久化

### 保存到 KV

```javascript
// edge-functions/api/workflows/index.js

export async function onRequestPost(context) {
  const workflow = await context.request.json();

  // 验证工作流结构
  if (!workflow.nodes || !workflow.edges) {
    return new Response(
      JSON.stringify({ error: 'Invalid workflow structure' }),
      { status: 400 }
    );
  }

  // 简化节点数据（移除位置信息用于存储）
  const simplifiedNodes = workflow.nodes.map(({ id, type, data }) => ({
    id, type, data
  }));

  const workflowData = {
    ...workflow,
    nodes: simplifiedNodes,
    savedAt: new Date().toISOString(),
  };

  await my_kv.put(`workflow:${workflow.id}`, JSON.stringify(workflowData));

  return new Response(JSON.stringify({ success: true }), { status: 201 });
}
```

## 性能优化

### 大型工作流

- 使用 `onlyRenderVisibleElements` 限制渲染
- 虚拟化节点列表
- 使用 `nodeExtent` 限制画布范围

```tsx
<ReactFlow
  nodes={nodes}
  edges={edges}
  onlyRenderVisibleElements={true}
  nodeExtent={[[0, 0], [2000, 2000]]}
  fitView
/>
```

### 缩略图

使用 MiniMap 展示全局视图：

```tsx
import { MiniMap } from '@xyflow/react';

<ReactFlow>
  <MiniMap
    nodeColor={(node) => node.data.color || '#999'}
    maskColor="rgb(240, 240, 240, 0.8)"
  />
</ReactFlow>
```

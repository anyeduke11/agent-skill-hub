import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  type Node,
  type Edge,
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
    <div className="h-[600px] w-full rounded-xl border bg-card">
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
          nodeColor={(node) => (node.data as { color?: string }).color || '#999'}
          maskColor="rgb(240, 240, 240, 0.8)"
        />
        <Background color="#aaa" gap={16} />
      </ReactFlow>
    </div>
  );
}

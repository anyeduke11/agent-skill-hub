import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { AgentNodeData } from '@/types/agent';

export function AgentNode({ data }: NodeProps) {
  const nodeData = data as unknown as AgentNodeData;

  return (
    <div
      className="px-4 py-3 rounded-xl shadow-lg border-2 min-w-[150px]"
      style={{
        backgroundColor: 'white',
        borderColor: nodeData.color || '#6366f1',
      }}
    >
      <Handle type="target" position={Position.Top} />

      <div className="flex items-center gap-2">
        <span className="text-2xl">{nodeData.icon || '🤖'}</span>
        <div>
          <div className="font-semibold text-sm">{nodeData.label}</div>
          <div className="text-xs text-muted-foreground">Agent</div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

import { Handle, Position, type NodeProps } from '@xyflow/react';

export function ConditionNode({ data }: NodeProps) {
  return (
    <div className="px-4 py-3 rounded-full shadow-md border-2 border-dashed min-w-[120px] bg-yellow-50">
      <Handle type="target" position={Position.Top} />

      <div className="flex items-center gap-2 justify-center">
        <span className="text-xl">❓</span>
        <div className="font-medium text-sm">{(data as { label?: string }).label || 'Condition'}</div>
      </div>

      <Handle type="source" position={Position.Bottom} />
      <Handle type="source" position={Position.Right} id="no" />
    </div>
  );
}

import { Handle, Position, type NodeProps } from '@xyflow/react';

interface SkillNodeData {
  label: string;
  icon?: string;
  color?: string;
}

export function SkillNode({ data }: NodeProps) {
  const nodeData = data as unknown as SkillNodeData;

  return (
    <div className="px-4 py-3 rounded-lg shadow-md border min-w-[130px] bg-white">
      <Handle type="target" position={Position.Top} />

      <div className="flex items-center gap-2">
        <span className="text-xl">{nodeData.icon || '🔧'}</span>
        <div>
          <div className="font-medium text-sm">{nodeData.label}</div>
          <div className="text-xs text-muted-foreground">Skill</div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

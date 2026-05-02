import type { Skill, SkillCategory } from '@/types/skill';

interface SkillCardProps {
  skill: Skill;
  onEdit?: () => void;
  onDelete?: () => void;
  onViewWorkflow?: () => void;
}

const CATEGORY_COLORS: Record<SkillCategory, string> = {
  coding: 'bg-purple-100 text-purple-700',
  writing: 'bg-pink-100 text-pink-700',
  research: 'bg-cyan-100 text-cyan-700',
  design: 'bg-violet-100 text-violet-700',
  data: 'bg-green-100 text-green-700',
  communication: 'bg-orange-100 text-orange-700',
  automation: 'bg-blue-100 text-blue-700',
  integration: 'bg-red-100 text-red-700',
};

const CATEGORY_LABELS: Record<SkillCategory, string> = {
  coding: '编程',
  writing: '写作',
  research: '调研',
  design: '设计',
  data: '数据',
  communication: '沟通',
  automation: '自动化',
  integration: '集成',
};

function getSkillIcon(iconName: string): string {
  const iconMap: Record<string, string> = {
    code: '💻',
    write: '✍️',
    search: '🔍',
    design: '🎨',
    data: '📊',
    chat: '💬',
    automation: '⚙️',
    integration: '🔗',
  };
  return iconMap[iconName] || '📦';
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function SkillCard({ skill, onEdit, onDelete, onViewWorkflow }: SkillCardProps) {
  return (
    <div className="rounded-xl border bg-white shadow transition-all duration-200 hover:shadow-lg">
      <div className="pb-3 pt-4 px-4">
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
              <p className="text-sm text-gray-500">{skill.nameEn}</p>
            </div>
          </div>
          <span className={`px-2 py-1 rounded text-xs ${CATEGORY_COLORS[skill.category]}`}>
            {CATEGORY_LABELS[skill.category]}
          </span>
        </div>
      </div>

      <div className="px-4 pb-4">
        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
          {skill.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {skill.capabilities.slice(0, 3).map((cap) => (
            <span key={cap} className="px-2 py-1 text-xs rounded-md bg-gray-100">
              {cap}
            </span>
          ))}
          {skill.capabilities.length > 3 && (
            <span className="px-2 py-1 text-xs rounded-md bg-gray-100">
              +{skill.capabilities.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>Agent: {skill.agent}</span>
          <span>•</span>
          <span>{formatDate(skill.updatedAt)}</span>
        </div>
      </div>

      <div className="px-4 pb-4 pt-0 flex gap-2">
        <button
          onClick={onEdit}
          className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50"
        >
          编辑
        </button>
        <button
          onClick={onViewWorkflow}
          className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50"
        >
          联动
        </button>
        <button
          onClick={onDelete}
          className="px-3 py-1 text-sm text-red-600 border border-red-300 rounded hover:bg-red-50"
        >
          删除
        </button>
      </div>
    </div>
  );
}

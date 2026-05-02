export type SkillCategory =
  | 'coding'
  | 'writing'
  | 'research'
  | 'design'
  | 'data'
  | 'communication'
  | 'automation'
  | 'integration';

export interface Skill {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  category: SkillCategory;
  tags: string[];
  icon: string;
  color: string;
  agent: string;
  capabilities: string[];
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface SkillInput {
  name: string;
  nameEn: string;
  description: string;
  category: SkillCategory;
  tags: string[];
  icon: string;
  color: string;
  agent: string;
  capabilities: string[];
}

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  coding: '编程开发',
  writing: '写作创作',
  research: '调研分析',
  design: '设计创意',
  data: '数据处理',
  communication: '沟通协作',
  automation: '自动化流程',
  integration: '系统集成',
};

export const CATEGORY_COLORS: Record<SkillCategory, string> = {
  coding: 'bg-purple-100 text-purple-700',
  writing: 'bg-pink-100 text-pink-700',
  research: 'bg-cyan-100 text-cyan-700',
  design: 'bg-violet-100 text-violet-700',
  data: 'bg-green-100 text-green-700',
  communication: 'bg-orange-100 text-orange-700',
  automation: 'bg-blue-100 text-blue-700',
  integration: 'bg-red-100 text-red-700',
};

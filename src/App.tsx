import { useState, useEffect } from 'react';
import { SkillCard } from './components/SkillCard';
import { WorkflowEditor } from './pages/WorkflowEditor';
import type { Skill } from './types/skill';

type Page = 'home' | 'workflow';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [skills, setSkills] = useState<Skill[]>([);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSkills();
  }, []);

  async function fetchSkills() {
    try {
      const res = await fetch('/api/skills');
      const data = await res.json();
      setSkills(data.skills || []);
    } catch (error) {
      console.error('Failed to fetch skills:', error);
      // 使用模拟数据用于演示
      setSkills(getMockSkills());
    } finally {
      setLoading(false);
    }
  }

  function getMockSkills(): Skill[] {
    return [
      {
        id: 'skill-1',
        name: '智能编码助手',
        nameEn: 'Code Assistant',
        description: 'AI 驱动的编程助手，支持代码审查、优化建议和自动补全',
        category: 'coding',
        tags: ['代码审查', '优化', '补全'],
        icon: 'code',
        color: '#6366f1',
        agent: 'Claude',
        capabilities: ['代码审查', '性能优化', 'Bug 修复', '重构建议'],
        status: 'active',
        createdAt: '2024-01-15T00:00:00.000Z',
        updatedAt: '2024-02-20T00:00:00.000Z',
      },
      {
        id: 'skill-2',
        name: '文章生成器',
        nameEn: 'Article Generator',
        description: '自动生成高质量文章、博客和报告',
        category: 'writing',
        tags: ['写作', '生成', '编辑'],
        icon: 'write',
        color: '#ec4899',
        agent: 'GPT-4',
        capabilities: ['博客写作', '报告生成', '文案编辑'],
        status: 'active',
        createdAt: '2024-01-20T00:00:00.000Z',
        updatedAt: '2024-02-18T00:00:00.000Z',
      },
    ];
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <h1 className="text-xl font-bold">Agent Skill Hub</h1>
          </div>

          <nav className="flex gap-4">
            <button
              onClick={() => setPage('home')}
              className={`px-3 py-2 rounded-lg text-sm ${
                page === 'home' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              技能广场
            </button>
            <button
              onClick={() => setPage('workflow')}
              className={`px-3 py-2 rounded-lg text-sm ${
                page === 'workflow' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              工作流编辑器
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {page === 'home' && (
          <div>
            {/* Hero */}
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold mb-2">管理你的 AI 技能</h2>
              <p className="text-gray-500">打通 Agent 协作流程，可视化工作流编排</p>
            </div>

            {/* Skills Grid */}
            {loading ? (
              <div className="text-center py-12 text-gray-400">加载中...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    onEdit={() => alert('编辑功能开发中')}
                    onDelete={() => alert('删除功能开发中')}
                    onViewWorkflow={() => setPage('workflow')}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {page === 'workflow' && (
          <div>
            <div className="mb-4">
              <h2 className="text-2xl font-bold">工作流编辑器</h2>
              <p className="text-gray-500">拖拽节点构建 Agent 联动流程</p>
            </div>
            <WorkflowEditor />
          </div>
        )}
      </main>
    </div>
  );
}

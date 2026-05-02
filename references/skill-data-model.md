# Skill 数据模型参考

本文档定义了 Agent Skill Hub 中使用的核心数据类型。

## Skill 数据结构

### 基础字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | `string` | ✅ | 唯一标识，格式: `skill:{timestamp}-{random}` |
| `name` | `string` | ✅ | 技能中文名称 |
| `nameEn` | `string` | ❌ | 技能英文名称 |
| `description` | `string` | ✅ | 详细描述，支持 Markdown |
| `category` | `SkillCategory` | ✅ | 技能分类 |
| `tags` | `string[]` | ❌ | 自定义标签 |
| `icon` | `string` | ❌ | 图标名称 (lucide-react) |
| `color` | `string` | ❌ | 主题色 (hex) |
| `agent` | `string` | ✅ | 所属 Agent 名称 |
| `capabilities` | `string[]` | ✅ | 能力列表 |
| `status` | `SkillStatus` | ❌ | 状态，默认 `active` |
| `createdAt` | `ISO8601` | ✅ | 创建时间 |
| `updatedAt` | `ISO8601` | ✅ | 更新时间 |

### 分类枚举

```typescript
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

### 状态枚举

```typescript
type SkillStatus =
  | 'active'    // 活跃
  | 'draft'     // 草稿
  | 'archived'; // 已归档
```

## KV 存储 Key 设计

| Key Pattern | 说明 | 示例 |
|-------------|------|------|
| `skill:{id}` | 单个技能 | `skill:1704067200000-abc123` |
| `skill:index:all` | 技能索引列表 | JSON array of IDs |
| `skill:index:{category}` | 分类索引 | JSON array of IDs |
| `workflow:{id}` | 单个工作流 | `workflow:1704067200001-def456` |
| `workflow:index:all` | 工作流索引 | JSON array of IDs |
| `execution:{id}` | 执行记录 | `execution:1704067200002-ghi789` |

## 索引维护策略

### 添加技能时

```javascript
// 1. 保存技能数据
await my_kv.put(`skill:${id}`, JSON.stringify(skill));

// 2. 更新全局索引
const allIndex = await my_kv.get('skill:index:all', 'json') || [];
allIndex.push(id);
await my_kv.put('skill:index:all', JSON.stringify(allIndex));

// 3. 更新分类索引
const categoryIndex = await my_kv.get(`skill:index:${category}`, 'json') || [];
categoryIndex.push(id);
await my_kv.put(`skill:index:${category}`, JSON.stringify(categoryIndex));
```

### 删除技能时

```javascript
// 1. 删除技能数据
await my_kv.delete(`skill:${id}`);

// 2. 从全局索引移除
let allIndex = await my_kv.get('skill:index:all', 'json') || [];
allIndex = allIndex.filter(skillId => skillId !== id);
await my_kv.put('skill:index:all', JSON.stringify(allIndex));

// 3. 从分类索引移除
let categoryIndex = await my_kv.get(`skill:index:${category}`, 'json') || [];
categoryIndex = categoryIndex.filter(skillId => skillId !== id);
await my_kv.put(`skill:index:${category}`, JSON.stringify(categoryIndex));
```

## 数据验证规则

### Skill 验证

```javascript
function validateSkill(skill) {
  const errors = [];

  if (!skill.name || skill.name.length < 2) {
    errors.push('名称至少需要2个字符');
  }

  if (!skill.description || skill.description.length < 10) {
    errors.push('描述至少需要10个字符');
  }

  const validCategories = ['coding', 'writing', 'research', 'design', 'data', 'communication', 'automation', 'integration'];
  if (!validCategories.includes(skill.category)) {
    errors.push('无效的分类');
  }

  if (!skill.agent) {
    errors.push('必须指定所属 Agent');
  }

  if (!skill.capabilities || skill.capabilities.length === 0) {
    errors.push('至少需要一个能力描述');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
```

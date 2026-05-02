/**
 * Edge Function: GET /api/skills
 * 从 KV 读取所有技能
 */
export async function onRequestGet(context) {
  try {
    const result = await my_kv.list({ prefix: 'skill:', limit: 256 });
    const skills = await Promise.all(
      result.keys.map(async (key) => {
        const skill = await my_kv.get(key.name, 'json');
        return skill;
      })
    );

    return new Response(JSON.stringify({ skills: skills.filter(Boolean) }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch skills' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/**
 * Edge Function: POST /api/skills
 * 创建新技能
 */
export async function onRequestPost(context) {
  try {
    const skill = await context.request.json();

    // 验证必填字段
    if (!skill.name || !skill.category) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: name, category' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 生成 ID 并保存
    const id = `skill:${Date.now()}-${Math.random().toString(36).slice(2)}`;
    skill.id = id;
    skill.createdAt = new Date().toISOString();
    skill.updatedAt = skill.createdAt;
    skill.status = skill.status || 'active';

    await my_kv.put(id, JSON.stringify(skill));

    return new Response(JSON.stringify({ skill }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to create skill' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

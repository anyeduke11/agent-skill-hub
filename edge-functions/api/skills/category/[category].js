/**
 * Edge Function: GET /api/skills/category/:category
 * 按分类获取技能
 */
export async function onRequestGet(context, category) {
  try {
    const result = await my_kv.list({ prefix: 'skill:', limit: 256 });
    const skills = await Promise.all(
      result.keys.map(async (key) => {
        const skill = await my_kv.get(key.name, 'json');
        return skill;
      })
    );

    const filtered = skills.filter((s) => s && s.category === category);

    return new Response(JSON.stringify({ skills: filtered }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch skills by category' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/**
 * Edge Function: GET /api/skills/:id
 * 获取单个技能详情
 */
export async function onRequestGet(context, id) {
  try {
    const skill = await my_kv.get(`skill:${id}`, 'json');

    if (!skill) {
      return new Response(
        JSON.stringify({ error: 'Skill not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(JSON.stringify({ skill }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch skill' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/**
 * Edge Function: DELETE /api/skills/:id
 * 删除技能
 */
export async function onRequestDelete(context, id) {
  try {
    await my_kv.delete(`skill:${id}`);

    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to delete skill' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

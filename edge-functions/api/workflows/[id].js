/**
 * Edge Function: GET /api/workflows/:id
 * 获取单个工作流
 */
export async function onRequestGet(context, id) {
  try {
    const workflow = await my_kv.get(`workflow:${id}`, 'json');

    if (!workflow) {
      return new Response(
        JSON.stringify({ error: 'Workflow not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(JSON.stringify({ workflow }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch workflow' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/**
 * Edge Function: PUT /api/workflows/:id
 * 更新工作流
 */
export async function onRequestPut(context, id) {
  try {
    const updates = await context.request.json();
    const existing = await my_kv.get(`workflow:${id}`, 'json');

    if (!existing) {
      return new Response(
        JSON.stringify({ error: 'Workflow not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    await my_kv.put(`workflow:${id}`, JSON.stringify(updated));

    return new Response(JSON.stringify({ workflow: updated }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to update workflow' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/**
 * Edge Function: DELETE /api/workflows/:id
 * 删除工作流
 */
export async function onRequestDelete(context, id) {
  try {
    await my_kv.delete(`workflow:${id}`);

    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to delete workflow' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/**
 * Edge Function: GET /api/workflows
 * 获取所有工作流
 */
export async function onRequestGet(context) {
  try {
    const result = await my_kv.list({ prefix: 'workflow:', limit: 256 });
    const workflows = await Promise.all(
      result.keys.map(async (key) => {
        const workflow = await my_kv.get(key.name, 'json');
        return workflow;
      })
    );

    return new Response(JSON.stringify({ workflows: workflows.filter(Boolean) }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch workflows' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/**
 * Edge Function: POST /api/workflows
 * 创建新工作流
 */
export async function onRequestPost(context) {
  try {
    const workflow = await context.request.json();

    if (!workflow.name) {
      return new Response(
        JSON.stringify({ error: 'Missing required field: name' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const id = `workflow:${Date.now()}-${Math.random().toString(36).slice(2)}`;
    workflow.id = id;
    workflow.createdAt = new Date().toISOString();
    workflow.updatedAt = workflow.createdAt;

    await my_kv.put(id, JSON.stringify(workflow));

    return new Response(JSON.stringify({ workflow }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to create workflow' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

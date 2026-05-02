/**
 * Cloud Function: POST /api/workflow-executor/execute
 * 执行工作流（拓扑排序 + 并行执行）
 */
import { v4 as uuidv4 } from 'uuid';

/**
 * 拓扑排序
 */
function topologicalSort(nodes, edges) {
  const indegree = new Map();
  const graph = new Map();

  nodes.forEach((node) => {
    indegree.set(node.id, 0);
    graph.set(node.id, []);
  });

  edges.forEach((edge) => {
    graph.get(edge.source).push(edge.target);
    indegree.set(edge.target, indegree.get(edge.target) + 1);
  });

  const queue = [];
  indegree.forEach((deg, id) => {
    if (deg === 0) queue.push(id);
  });

  const sorted = [];
  while (queue.length > 0) {
    const current = queue.shift();
    sorted.push(nodes.find((n) => n.id === current));

    graph.get(current).forEach((neighbor) => {
      indegree.set(neighbor, indegree.get(neighbor) - 1);
      if (indegree.get(neighbor) === 0) queue.push(neighbor);
    });
  }

  return sorted.filter(Boolean);
}

/**
 * 执行单个节点
 */
async function executeNode(node, context) {
  const { label, type, config } = node.data;

  switch (type) {
    case 'agent':
      return { type: 'agent', label, result: `Executed agent: ${label}` };

    case 'skill':
      return { type: 'skill', label, result: `Executed skill: ${label}` };

    case 'condition':
      const conditionResult = Math.random() > 0.5;
      return { type: 'condition', label, result: conditionResult };

    case 'output':
      return { type: 'output', label, result: `Output: ${label}` };

    default:
      return { type: 'unknown', label, result: 'Unknown node type' };
  }
}

export async function POST(request) {
  try {
    const { workflowId, nodes, edges, input } = await request.json();

    if (!workflowId || !nodes || !edges) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: workflowId, nodes, edges' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const executionId = uuidv4();
    const results = [];

    // 拓扑排序执行节点
    const sortedNodes = topologicalSort(nodes, edges);

    for (const node of sortedNodes) {
      try {
        const result = await executeNode(node, { input, results });
        results.push({ nodeId: node.id, result });

        // 检查条件节点
        if (node.type === 'condition' && !result.result) {
          break;
        }
      } catch (error) {
        results.push({
          nodeId: node.id,
          error: error.message,
        });
      }
    }

    return new Response(
      JSON.stringify({
        executionId,
        workflowId,
        status: 'completed',
        results,
        completedAt: new Date().toISOString(),
      }),
      { headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Workflow execution failed', details: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

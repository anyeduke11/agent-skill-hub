# Agent 联动设计参考

本文档描述 Agent Skill Hub 中的 Agent 联动（工作流编排）功能的设计与实现。

## 概念定义

### 什么是 Agent 联动？

Agent 联动是指多个 AI Agent 协同工作，共同完成复杂任务的流程。每个 Agent 负责特定角色，通过消息传递和数据共享实现协作。

### 与 Moxt.ai 的对比

| 特性 | Moxt.ai | Agent Skill Hub |
|------|---------|-----------------|
| 定位 | AI 原生工作空间 | 技能管理中心 |
| Agent 协作 | Slack 内 @ 调用 | 可视化工作流 |
| 技能管理 | 共享知识库 | 个人技能库 |
| 可视化 | 文字描述 | 流程图 |
| 部署 | SaaS | EdgeOne Pages |

## 工作流模型

### 节点类型

| 类型 | 说明 | 输入 | 输出 |
|------|------|------|------|
| `agent` | AI Agent 节点 | 消息/数据 | 处理结果 |
| `skill` | 技能调用节点 | 参数 | 执行结果 |
| `condition` | 条件判断节点 | 布尔表达式 | 是/否分支 |
| `input` | 输入节点 | — | 外部输入 |
| `output` | 输出节点 | 结果 | — |

### 边的类型

| 类型 | 说明 |
|------|------|
| `default` | 默认顺序执行 |
| `conditional` | 条件分支 |
| `error` | 错误处理 |

## 执行引擎设计

### 拓扑排序

```javascript
// 执行前对节点进行拓扑排序，确保依赖顺序正确

function topologicalSort(nodes, edges) {
  const inDegree = {};
  const adjacency = {};

  // 初始化
  nodes.forEach((node) => {
    inDegree[node.id] = 0;
    adjacency[node.id] = [];
  });

  // 构建图
  edges.forEach((edge) => {
    adjacency[edge.source].push(edge.target);
    inDegree[edge.target]++;
  });

  // BFS
  const queue = nodes.filter((n) => inDegree[n.id] === 0);
  const sorted = [];

  while (queue.length > 0) {
    const node = queue.shift();
    sorted.push(node);

    adjacency[node.id].forEach((neighbor) => {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) {
        queue.push(nodes.find((n) => n.id === neighbor));
      }
    });
  }

  return sorted;
}
```

### 并行执行

```javascript
// 同一层级的节点可以并行执行

async function executeLevel(nodes, context) {
  const promises = nodes.map((node) => executeNode(node, context));
  return Promise.all(promises);
}

async function executeWorkflow(workflow, input) {
  const levels = groupByLevel(workflow.nodes, workflow.edges);

  let context = { input, results: {} };

  for (const level of levels) {
    const results = await executeLevel(level, context);
    results.forEach((result, index) => {
      context.results[level[index].id] = result;
    });
  }

  return context.results;
}
```

### 条件处理

```javascript
function evaluateCondition(node, context) {
  const { expression, leftValue, operator, rightValue } = node.data.config;

  // 支持简单表达式
  const left = resolveValue(leftValue, context);
  const right = resolveValue(rightValue, context);

  switch (operator) {
    case '==': return left === right;
    case '!=': return left !== right;
    case '>': return left > right;
    case '<': return left < right;
    case '>=': return left >= right;
    case '<=': return left <= right;
    case 'contains': return String(left).includes(right);
    case 'exists': return left !== null && left !== undefined;
    default: return false;
  }
}
```

## 预置工作流模板

### 模板 1: 研究报告生成

```
输入 → 研究Agent → 搜索Skill → 分析Skill → 条件判断
                                                    ↓ (通过)
                                              写作Agent → 输出
                                                    ↓ (不通过)
                                              重试或结束
```

### 模板 2: 代码审查流程

```
输入 → 理解需求Agent → 搜索代码Skill → 分析代码Skill
                                              ↓
                                        代码审查Agent → 输出
```

### 模板 3: 数据分析管道

```
数据源 → ETL处理 → 质量检查 → 条件判断
                              ↓(合格)      ↓(不合格)
                         分析Agent     告警通知
                              ↓
                         可视化Agent → 输出
```

## Agent 定义

### Agent Schema

```typescript
interface Agent {
  id: string;
  name: string;
  description: string;
  model: string;              // claude-3-5-sonnet, gpt-4, etc.
  personality?: string;
  skills: string[];           // 关联的技能 ID
  capabilities: string[];
  tools: string[];            // 可用工具
  memory?: string;            // 记忆配置
  temperature: number;        // 0-1
  maxTokens?: number;
  systemPrompt?: string;
}
```

### 内置 Agent

| Agent | 模型 | 专长 |
|-------|------|------|
| Research Agent | Claude 3.5 Sonnet | 信息检索、分析、总结 |
| Writer Agent | GPT-4 | 内容创作、文案撰写 |
| Coder Agent | Claude 3.5 Sonnet | 代码生成、调试、优化 |
| Designer Agent | GPT-4 Vision | UI/UX 设计建议 |
| Analyst Agent | Claude 3.5 Sonnet | 数据分析、图表生成 |

## 消息传递

### 消息格式

```typescript
interface Message {
  id: string;
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string;
  metadata?: {
    agentId?: string;
    skillId?: string;
    timestamp?: string;
    attachments?: Attachment[];
  };
}

interface Attachment {
  type: 'image' | 'file' | 'code';
  url?: string;
  content?: string;
}
```

### 上下文传播

```javascript
function buildContext(node, previousResults, workflow) {
  const context = {
    nodeId: node.id,
    nodeType: node.type,
    config: node.data.config,

    // 来自前置节点的结果
    inputs: {},
    // 完整工作流信息
    workflow: {
      id: workflow.id,
      name: workflow.name,
    },
    // 全局变量
    globals: workflow.globals || {},
  };

  // 收集所有前置节点的输出
  workflow.edges
    .filter((edge) => edge.target === node.id)
    .forEach((edge) => {
      context.inputs[edge.source] = previousResults[edge.source];
    });

  return context;
}
```

## 错误处理

### 重试策略

```javascript
async function executeWithRetry(node, context, maxRetries = 3) {
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await executeNode(node, context);
    } catch (error) {
      lastError = error;
      console.error(`Attempt ${attempt} failed:`, error);

      if (attempt < maxRetries) {
        // 指数退避
        await sleep(Math.pow(2, attempt) * 1000);
      }
    }
  }

  throw new Error(`All ${maxRetries} attempts failed: ${lastError.message}`);
}
```

### 降级处理

```javascript
async function executeWithFallback(node, context) {
  try {
    return await executeNode(node, context);
  } catch (error) {
    console.warn('Primary execution failed, using fallback:', error);

    if (node.data.fallback) {
      return executeNode({
        ...node,
        data: { ...node.data, ...node.data.fallback }
      }, context);
    }

    throw error;
  }
}
```

## 监控与日志

### 执行记录

```javascript
interface ExecutionRecord {
  id: string;
  workflowId: string;
  startTime: string;
  endTime?: string;
  status: 'running' | 'completed' | 'failed';
  nodeResults: {
    nodeId: string;
    startTime: string;
    endTime?: string;
    status: 'pending' | 'running' | 'completed' | 'failed';
    output?: any;
    error?: string;
  }[];
}
```

### 实时状态

通过 WebSocket 推送执行状态：

```javascript
// cloud-functions/websocket/ws.js

export function onRequestGet(context) {
  const { request } = context;
  const upgradeHeader = request.headers.get('upgrade');

  if (upgradeHeader !== 'websocket') {
    return new Response('Expected WebSocket', { status: 426 });
  }

  const { socket, response } = new WebSocketPair();

  socket.addEventListener('message', async (event) => {
    const message = JSON.parse(event.data);

    if (message.type === 'subscribe') {
      // 订阅特定工作流执行
      subscribeToExecution(socket, message.workflowId);
    }
  });

  socket.addEventListener('close', () => {
    // 清理订阅
  });

  return response;
}

// 推送状态更新
function broadcastExecutionUpdate(socket, update) {
  socket.send(JSON.stringify({
    type: 'execution_update',
    data: update,
  }));
}
```

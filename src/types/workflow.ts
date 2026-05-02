export interface Workflow {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  owner: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowNode {
  id: string;
  type: 'agent' | 'skill' | 'condition' | 'output';
  position: { x: number; y: number };
  data: {
    label: string;
    icon?: string;
    color?: string;
    config?: Record<string, unknown>;
  };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  type?: 'default' | 'conditional';
}

export interface WorkflowInput {
  name: string;
  description: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  isPublic: boolean;
}

export interface WorkflowExecution {
  executionId: string;
  workflowId: string;
  status: 'running' | 'completed' | 'failed';
  results: NodeExecutionResult[];
  startedAt: string;
  completedAt?: string;
}

export interface NodeExecutionResult {
  nodeId: string;
  result: unknown;
  error?: string;
}

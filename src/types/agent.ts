export interface Agent {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  model: string;
  icon: string;
  color: string;
  skills: string[];
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface AgentMessage {
  id: string;
  agentId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface AgentSyncRequest {
  agentId: string;
  skills: string[];
  timestamp: string;
}

export interface WebMcpToolParameterSchema {
  type: string;
  description?: string;
  enum?: string[];
}

export interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, WebMcpToolParameterSchema>;
    required?: string[];
  };
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

export interface WebMcpModelContext {
  registerTool?: (tool: WebMcpToolDefinition) => void;
  unregisterTool?: (name: string) => void;
}

export type NavigatorModelContext = WebMcpModelContext;

declare global {
  interface Document {
    modelContext?: WebMcpModelContext;
  }

  interface Navigator {
    modelContext?: WebMcpModelContext;
  }
}

declare module 'react' {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
  }
}

export {};

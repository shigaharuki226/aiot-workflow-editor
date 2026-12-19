import type { Edge } from "@xyflow/react";
import type { AppNode } from "./nodes";

export type WorkflowFile = {
  version: 1;
  nodes: AppNode[];
  edges: Edge[];
};

const NODE_TYPES = ["inputNode", "aiNode", "outputNode"];

export function toWorkflowJson(nodes: AppNode[], edges: Edge[]): string {
  const file: WorkflowFile = {
    version: 1,
    nodes: nodes.map(({ id, type, position, data }) => ({ id, type, position, data }) as AppNode),
    edges: edges.map(({ id, source, target }) => ({ id, source, target })),
  };
  return JSON.stringify(file, null, 2);
}

export function parseWorkflowJson(text: string): WorkflowFile {
  const parsed: unknown = JSON.parse(text);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("JSONの形式が正しくありません");
  }
  const { nodes, edges } = parsed as { nodes?: unknown; edges?: unknown };
  if (!Array.isArray(nodes) || !Array.isArray(edges)) {
    throw new Error("nodes と edges が見つかりません");
  }
  for (const node of nodes) {
    if (!NODE_TYPES.includes(node?.type)) {
      throw new Error(`不明なノードの種類です: ${node?.type}`);
    }
  }
  return { version: 1, nodes: nodes as AppNode[], edges: edges as Edge[] };
}

cat > src/nodes.tsx << 'EOF'
import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";

export type InputNodeData = { label: string; text: string };
export type AiNodeData = { label: string; model: string; prompt: string };
export type OutputNodeData = { label: string; format: string };

export type InputNodeType = Node<InputNodeData, "inputNode">;
export type AiNodeType = Node<AiNodeData, "aiNode">;
export type OutputNodeType = Node<OutputNodeData, "outputNode">;
export type AppNode = InputNodeType | AiNodeType | OutputNodeType;
export type AppNodeType = "inputNode" | "aiNode" | "outputNode";

export function InputNode({ data }: NodeProps<InputNodeType>) {
  return (
    <div className="node node-input">
      <div className="node-title">入力</div>
      <div className="node-label">{data.label}</div>
      <div className="node-detail">{data.text || "（未設定）"}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export function AiNode({ data }: NodeProps<AiNodeType>) {
  return (
    <div className="node node-ai">
      <Handle type="target" position={Position.Left} />
      <div className="node-title">AI処理</div>
      <div className="node-label">{data.label}</div>
      <div className="node-detail">モデル: {data.model || "（未設定）"}</div>
      <div className="node-detail">指示: {data.prompt || "（未設定）"}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export function OutputNode({ data }: NodeProps<OutputNodeType>) {
  return (
    <div className="node node-output">
      <Handle type="target" position={Position.Left} />
      <div className="node-title">出力</div>
      <div className="node-label">{data.label}</div>
      <div className="node-detail">形式: {data.format}</div>
    </div>
  );
}

export const nodeTypes = {
  inputNode: InputNode,
  aiNode: AiNode,
  outputNode: OutputNode,
};
EOF
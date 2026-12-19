import { useCallback, useState } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  Controls,
  Panel,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  useReactFlow,
  type Edge,
  type NodeChange,
  type EdgeChange,
  type Connection,
  type XYPosition,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { nodeTypes, type AppNode, type AppNodeType } from "./nodes";
import { SettingsPanel } from "./SettingsPanel";

const initialNodes: AppNode[] = [
  { id: "1", type: "inputNode", position: { x: 0, y: 0 }, data: { label: "問い合わせ文", text: "" } },
  { id: "2", type: "aiNode", position: { x: 260, y: 0 }, data: { label: "要約", model: "", prompt: "" } },
  { id: "3", type: "outputNode", position: { x: 520, y: 0 }, data: { label: "結果表示", format: "text" } },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
];

function createNode(type: AppNodeType, position: XYPosition): AppNode {
  const id = `${type}-${Date.now()}`;
  switch (type) {
    case "inputNode":
      return { id, type, position, data: { label: "入力", text: "" } };
    case "aiNode":
      return { id, type, position, data: { label: "AI処理", model: "", prompt: "" } };
    case "outputNode":
      return { id, type, position, data: { label: "出力", format: "text" } };
  }
}

function Flow() {
  const [nodes, setNodes] = useState<AppNode[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const { screenToFlowPosition } = useReactFlow();

  const selectedNode = nodes.find((node) => node.selected);

  const onNodesChange = useCallback(
    (changes: NodeChange<AppNode>[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [],
  );
  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [],
  );
  const addNode = useCallback(
    (type: AppNodeType) => {
      const center = screenToFlowPosition({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      });
      setNodes((nds) => {
        const offset = (nds.length % 5) * 20;
        const position = { x: center.x - 80 + offset, y: center.y - 40 + offset };
        return [...nds, createNode(type, position)];
      });
    },
    [screenToFlowPosition],
  );
  const updateNodeData = useCallback(
    (id: string, data: Partial<AppNode["data"]>) => {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === id ? ({ ...node, data: { ...node.data, ...data } } as AppNode) : node,
        ),
      );
    },
    [],
  );

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Panel position="top-left">
          <div className="toolbar">
            <button onClick={() => addNode("inputNode")}>＋ 入力</button>
            <button onClick={() => addNode("aiNode")}>＋ AI処理</button>
            <button onClick={() => addNode("outputNode")}>＋ 出力</button>
          </div>
        </Panel>
        {selectedNode && (
          <Panel position="top-right">
            <SettingsPanel node={selectedNode} onChange={updateNodeData} />
          </Panel>
        )}
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <Flow />
    </ReactFlowProvider>
  );
}

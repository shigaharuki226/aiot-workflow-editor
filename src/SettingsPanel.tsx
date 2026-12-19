import type { AppNode } from "./nodes";

type Props = {
  node: AppNode;
  onChange: (id: string, data: Partial<AppNode["data"]>) => void;
};

export function SettingsPanel({ node, onChange }: Props) {
  return (
    <div className="settings">
      <div className="settings-title">ノードの設定</div>
      <label>
        名前
        <input
          value={node.data.label}
          onChange={(e) => onChange(node.id, { label: e.target.value })}
        />
      </label>
      {node.type === "inputNode" && (
        <label>
          入力する文章
          <textarea
            value={node.data.text}
            onChange={(e) => onChange(node.id, { text: e.target.value })}
          />
        </label>
      )}
      {node.type === "aiNode" && (
        <>
          <label>
            モデル
            <input
              value={node.data.model}
              placeholder="使用するAIモデル名"
              onChange={(e) => onChange(node.id, { model: e.target.value })}
            />
          </label>
          <label>
            AIへの指示
            <textarea
              value={node.data.prompt}
              placeholder="例: 3行で要約してください"
              onChange={(e) => onChange(node.id, { prompt: e.target.value })}
            />
          </label>
        </>
      )}
      {node.type === "outputNode" && (
        <label>
          出力形式
          <select
            value={node.data.format}
            onChange={(e) => onChange(node.id, { format: e.target.value })}
          >
            <option value="text">テキスト</option>
            <option value="markdown">Markdown</option>
            <option value="json">JSON</option>
          </select>
        </label>
      )}
    </div>
  );
}

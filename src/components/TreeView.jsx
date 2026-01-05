import TreeNode from "./TreeNode";

const TreeView = ({ node }) => {
  if (!node) return null;

  return (
    <div style={{ textAlign: "center" }}>
      <TreeNode value={node.value} bf={node.bf} />

      <div style={{ display: "flex", justifyContent: "center", gap: "40px" }}>
        <TreeView node={node.left} />
        <TreeView node={node.right} />
      </div>
    </div>
  );
};

export default TreeView;

const AVLTreeVisualizer = ({ node }) => {
  if (!node) return null;

  return (
    <div className="tree-node">
      <div className="node-value">{node.value}</div>

      <div className="children">
        {node.left && (
          <AVLTreeVisualizer key={node.left.value} node={node.left} />
        )}
        {node.right && (
          <AVLTreeVisualizer key={node.right.value} node={node.right} />
        )}
      </div>
    </div>
  );
};

export default AVLTreeVisualizer;

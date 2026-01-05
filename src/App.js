import { useState } from "react";
import AVLTree from "./dsa/AVLTree";
import TreeView from "./components/AVLTreeVisualizer";
import RotationInfo from "./components/RotationInfo";
import "./App.css";

const tree = new AVLTree();

function App() {
  const [value, setValue] = useState("");
  const [root, setRoot] = useState(null);
  const [rotationType, setRotationType] = useState("");

  const handleInsert = () => {
    if (value === "") return;

    setRoot((prevRoot) =>
      tree.insert(prevRoot, Number(value), setRotationType)
    );

    setValue("");
  };

  return (
    <div className="avl-container">
      <h2>AVL Tree Visualizer</h2>

      <input
        type="number"
        value={value}
        placeholder="Enter value"
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleInsert}>Insert</button>

      <RotationInfo type={rotationType} />

      <div className="tree">
        <TreeView node={root} />
      </div>
    </div>
  );
}

export default App;

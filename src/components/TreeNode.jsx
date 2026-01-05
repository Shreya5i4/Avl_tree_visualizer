const TreeNode = ({ value, bf }) => {
  const color =
    bf > 1 || bf < -1 ? "#e53935" : "#43a047";

  return (
    <div
      style={{
        width: 50,
        height: 50,
        borderRadius: "50%",
        backgroundColor: color,
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        fontWeight: "bold"
      }}
    >
      {value}
      <small>{bf}</small>
    </div>
  );
};

export default TreeNode;

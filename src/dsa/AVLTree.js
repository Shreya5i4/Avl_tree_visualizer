class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class AVLTree {
  height(node) {
    return node ? node.height : 0;
  }

  getBalance(node) {
    return node ? this.height(node.left) - this.height(node.right) : 0;
  }

  rightRotate(y) {
    const x = y.left;
    const T2 = x.right;

    x.right = y;
    y.left = T2;

    y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;
    x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;

    return x;
  }

  leftRotate(x) {
    const y = x.right;
    const T2 = y.left;

    y.left = x;
    x.right = T2;

    x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;
    y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;

    return y;
  }

  insert(node, value, setRotationType) {
  if (!node) return new Node(value);

  // CREATE A NEW COPY (IMPORTANT)
  const newNode = new Node(node.value);
  newNode.left = node.left;
  newNode.right = node.right;
  newNode.height = node.height;

  if (value < newNode.value)
    newNode.left = this.insert(newNode.left, value, setRotationType);
  else if (value > newNode.value)
    newNode.right = this.insert(newNode.right, value, setRotationType);
  else return newNode;

  newNode.height =
    1 + Math.max(this.height(newNode.left), this.height(newNode.right));

  const balance = this.getBalance(newNode);

  // LL
  if (balance > 1 && value < newNode.left.value) {
    setRotationType("LL Rotation");
    return this.rightRotate(newNode);
  }

  // RR
  if (balance < -1 && value > newNode.right.value) {
    setRotationType("RR Rotation");
    return this.leftRotate(newNode);
  }

  // LR
  if (balance > 1 && value > newNode.left.value) {
    setRotationType("LR Rotation");
    newNode.left = this.leftRotate(newNode.left);
    return this.rightRotate(newNode);
  }

  // RL
  if (balance < -1 && value < newNode.right.value) {
    setRotationType("RL Rotation");
    newNode.right = this.rightRotate(newNode.right);
    return this.leftRotate(newNode);
  }

  return newNode;
}

}

export default AVLTree;

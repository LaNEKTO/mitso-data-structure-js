import { NotImplementedError } from "../extensions/index.js";

// import { Node } from '../extensions/list-tree.js';

class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

/**
 * Implement simple binary search tree according to task description
 * using Node from extensions
 */
export default class BinarySearchTree {
  constructor() {
    this.head = null;
  }

  root() {
    return this.head;
  }

  add(data) {
    this.head = addNode(this.head, data);
  }

  has(data) {
    return this.find(data) !== null;
  }

  find(data) {
    return findNode(this.head, data);
  }

  remove(data) {
    this.head = removeNode(this.head, data);
  }

  min() {
    if (!this.head) return null;
    return minNode(this.head).data;
  }

  max() {
    if (!this.head) return null;
    return maxNode(this.head).data;
  }
}

function addNode(node, data) {
  if (!node) return new Node(data);
  if (data < node.data) node.left = addNode(node.left, data);
  if (data > node.data) node.right = addNode(node.right, data);
  return node;
}

function findNode(node, data) {
  if (!node) return null;
  if (data === node.data) return node;
  return data < node.data ? findNode(node.left, data) : findNode(node.right, data);
}

function minNode(node) {
  return node.left ? minNode(node.left) : node;
}

function maxNode(node) {
  return node.right ? maxNode(node.right) : node;
}

function removeNode(node, data) {
  if (!node) return null;
  if (data < node.data) {
    node.left = removeNode(node.left, data);
  } else if (data > node.data) {
    node.right = removeNode(node.right, data);
  } else {
    if (!node.left) return node.right;
    if (!node.right) return node.left;
    node.data = minNode(node.right).data;
    node.right = removeNode(node.right, node.data);
  }
  return node;
}
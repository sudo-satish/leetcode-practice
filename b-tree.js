class Node {
    value;
    left;
    right;
    constructor(value) {
        this.value = value;
    }
}

class BinaryTree {
    topNode;
    insert(value) {
        const node = new Node(value);

        if (!this.topNode) {
            this.topNode = node;
            return;
        }

        let topNode = this.topNode;

        while (topNode) {
            if (topNode.value > value) {
                if (topNode.left) {
                    topNode = topNode.left
                } else {
                    topNode.left = node;
                    topNode = undefined;
                }
            } else {
                if (topNode.right) {
                    topNode = topNode.right
                } else {
                    topNode.right = node;
                    topNode = undefined;
                }
            }
        }
    }

    search(value) {
        if (!this.topNode) { return false }
        let topNode = this.topNode;

        while (topNode) {
            if (topNode.value === value) return true;
            topNode = topNode.value > value ? topNode.left : topNode.right;
        }

        return false
    }

    sort(node = this.topNode, results = []) {

        if (node.left) {
            this.sort(node.left, results)
        }
        results.push(node.value);

        if (node.right) {
            this.sort(node.right, results)
        }

        return results
    }
    preOrder(node = this.topNode, results = []) {

        results.push(node.value);
        if (node.left) {
            this.preOrder(node.left, results)
        }

        if (node.right) {
            this.preOrder(node.right, results)
        }

        return results
    }
    postOrder(node = this.topNode, results = []) {

        if (node.left) {
            this.postOrder(node.left, results)
        }

        if (node.right) {
            this.postOrder(node.right, results)
        }
        results.push(node.value);

        return results
    }
}

const bt = new BinaryTree();

[10, 5, 15, 3, 7, 12, 20].forEach(v => bt.insert(v))

// console.log(bt.topNode);
// console.log("5 => ", bt.search(5))
// console.log("1 => ", bt.search(1))
// console.log("7 => ", bt.search(7))
// console.log("9 => ", bt.search(9))

console.log("Sorted In_order => ", bt.sort())
console.log("Sorted PreOrder => ", bt.preOrder())
console.log("Sorted Post Oder => ", bt.postOrder())
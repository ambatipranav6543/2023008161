export default class MinHeap {
    constructor(limit) {
        this.heap = [];
        this.limit = limit;
    }

    parent(i) {
        return Math.floor((i - 1) / 2);
    }

    left(i) {
        return i * 2 + 1;
    }

    right(i) {
        return i * 2 + 2;
    }

    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    heapifyUp(index) {
        while (
            index > 0 &&
            this.heap[this.parent(index)].score >
                this.heap[index].score
        ) {
            this.swap(index, this.parent(index));
            index = this.parent(index);
        }
    }

    heapifyDown(index) {
        let smallest = index;

        const left = this.left(index);
        const right = this.right(index);

        if (
            left < this.heap.length &&
            this.heap[left].score < this.heap[smallest].score
        ) {
            smallest = left;
        }

        if (
            right < this.heap.length &&
            this.heap[right].score < this.heap[smallest].score
        ) {
            smallest = right;
        }

        if (smallest !== index) {
            this.swap(index, smallest);
            this.heapifyDown(smallest);
        }
    }

    insert(item) {
        if (this.heap.length < this.limit) {
            this.heap.push(item);
            this.heapifyUp(this.heap.length - 1);
            return;
        }

        if (item.score > this.heap[0].score) {
            this.heap[0] = item;
            this.heapifyDown(0);
        }
    }

    getTopItems() {
        return [...this.heap].sort(
            (a, b) => b.score - a.score
        );
    }
}
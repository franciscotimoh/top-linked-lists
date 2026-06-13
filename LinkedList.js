function createNode(value = null, nextNode = null) {
    return {
        value,
        nextNode,
    };
}

function createLinkedList() {
    let headNode = null;
    let listSize = 0;

    const append = (value) => {
        let newNode = createNode(value);
        if (listSize === 0) {
            headNode = newNode;
        } else {
            let temp = headNode;
            while (temp.nextNode) {
                temp = temp.nextNode;
            }

            temp.nextNode = newNode;
        }
        listSize++;
    };

    const prepend = (value) => {
        let newNode = createNode(value);
        newNode.nextNode = headNode;
        headNode = newNode;
        listSize++;
    };

    const size = () => {
        return listSize;
    };

    const head = () => {
        if (listSize === 0) {
            return undefined;
        }

        return headNode.value;
    };

    const tail = () => {
        if (listSize === 0) {
            return undefined;
        }

        let temp = headNode;
        while (temp.nextNode) {
            temp = temp.nextNode;
        }

        return temp.value;
    };

    const at = (index) => {
        if (index >= listSize || index < 0) {
            return undefined;
        }

        let temp = headNode;
        for (let i = 0; i < index; i++) {
            temp = temp.nextNode;
        }

        return temp.value;
    };

    const pop = () => {
        if (listSize === 0) {
            return undefined;
        }

        let temp = headNode;
        headNode = headNode.nextNode;
        listSize--;

        return temp.value;
    };

    const contains = (value) => {
        let temp = headNode;
        while (temp.nextNode) {
            if (temp.value === value) {
                return true;
            }

            temp = temp.nextNode;
        }

        return false;
    };

    const findIndex = (value) => {
        let index = 0;
        let temp = headNode;
        while (temp.nextNode) {
            if (temp.value === value) {
                return index;
            }

            temp = temp.nextNode;
            index++;
        }

        return -1;
    };

    const toString = () => {
        if (listSize === 0) {
            return "";
        }

        const result = [];
        let temp = headNode;
        while (temp.nextNode) {
            result.push(`( ${temp.value} )`);
            temp = temp.nextNode;
        }

        result.push(`( ${temp.value} )`);
        result.push("null");
        return result.join(" -> ");
    };

    const insertAt = (index, ...values) => {
        if (index > listSize || index < 0) {
            throw new RangeError("Index out of bounds");
        }

        let temp = headNode;
        for (let i = 0; i < index - 1; i++) {
            temp = temp.nextNode;
        }

        const next = temp.nextNode;
        for (let value of values) {
            const newNode = createNode(value);
            temp.nextNode = newNode;
            temp = temp.nextNode;
            listSize++;
        }
        temp.nextNode = next;
    };

    const removeAt = (index) => {
        if (index >= listSize || index < 0) {
            throw new RangeError("Index out of bounds");
        }

        if (index === 0) {
            pop();
            return;
        }

        let temp = headNode;
        for (let i = 0; i < index - 1; i++) {
            temp = temp.nextNode;
        }

        temp.nextNode = temp.nextNode.nextNode;
    };

    return {
        append,
        prepend,
        size,
        head,
        tail,
        at,
        pop,
        contains,
        findIndex,
        toString,
        insertAt,
        removeAt,
    };
}

export default createLinkedList;

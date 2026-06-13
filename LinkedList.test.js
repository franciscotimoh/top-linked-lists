import createLinkedList from "./LinkedList.js";

describe("createLinkedList", () => {
    test("append adds node to end of linked list", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        expect(list.toString()).toEqual("( 1 ) -> ( 2 ) -> null");
    });

    test("prepend adds node to beginning of linked list", () => {
        const list = createLinkedList();
        list.prepend("1");
        list.prepend("2");
        expect(list.toString()).toEqual("( 2 ) -> ( 1 ) -> null");
    });

    test("size returns length of linked list", () => {
        const list = createLinkedList();
        list.prepend("1");
        list.prepend("2");
        expect(list.size()).toEqual(2);
    });

    test("head returns first node of linked list", () => {
        const list = createLinkedList();
        list.append("1");
        expect(list.head()).toEqual("1");
    });

    test("head returns undefined for empty linked list", () => {
        const list = createLinkedList();
        expect(list.head()).toEqual(undefined);
    });

    test("tail returns last node of linked list", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        list.append("4");
        list.append("5");
        list.append("6");
        expect(list.tail()).toEqual("6");
    });

    test("tail returns undefined for empty linked list", () => {
        const list = createLinkedList();
        expect(list.tail()).toEqual(undefined);
    });

    test("at returns node at index of linked list", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        list.append("4");
        list.append("5");
        list.append("6");
        expect(list.at(3)).toEqual("4");
    });

    test("at returns undefined for negative index", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        expect(list.at(-2)).toEqual(undefined);
    });

    test("at returns undefined for invalid index", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        expect(list.at(10)).toEqual(undefined);
    });

    test("pop removes the first node and returns its value", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");

        const result = list.pop();
        expect(result).toEqual("1");
        expect(list.toString()).toEqual("( 2 ) -> ( 3 ) -> null");
    });

    test("pop returns undefined if the list is empty", () => {
        const list = createLinkedList();
        const result = list.pop();
        expect(result).toEqual(undefined);
    });

    test("contains returns true if value exists in linked list", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        list.append("4");
        list.append("5");
        list.append("6");
        const result = list.contains("5");
        expect(result).toEqual(true);
    });

    test("contains returns false if value doesn't exist in linked list", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        const result = list.contains("7");
        expect(result).toEqual(false);
    });

    test("findIndex returns index of value if found", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        list.append("4");
        list.append("5");
        list.append("6");
        const result = list.findIndex("5");
        expect(result).toEqual(4);
    });

    test("findIndex returns -1 if value not found", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        const result = list.findIndex("7");
        expect(result).toEqual(-1);
    });

    test("insertAt adds values to index", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        list.insertAt(1, 10, 11);
        expect(list.toString()).toEqual(
            "( 1 ) -> ( 10 ) -> ( 11 ) -> ( 2 ) -> ( 3 ) -> null",
        );
    });

    test("insertAt adds values to end of list", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("10");
        list.append("11");
        list.insertAt(3, 2, 3);
        expect(list.toString()).toEqual(
            "( 1 ) -> ( 10 ) -> ( 11 ) -> ( 2 ) -> ( 3 ) -> null",
        );
    });

    test("insertAt throws RangeError for invalid index", () => {
        const list = createLinkedList();
        expect(() => {
            list.insertAt(1, 1, 2, 3);
        }).toThrow(RangeError);
    });

    test("removeAt removes element from index", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        list.append("4");
        list.append("5");
        list.append("6");
        list.removeAt(4);
        expect(list.toString()).toEqual(
            "( 1 ) -> ( 2 ) -> ( 3 ) -> ( 4 ) -> ( 6 ) -> null",
        );
    });

    test("removeAt removes first element from index", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        list.removeAt(0);
        expect(list.toString()).toEqual("( 2 ) -> ( 3 ) -> null");
    });

    test("removeAt removes last element from index", () => {
        const list = createLinkedList();
        list.append("1");
        list.append("2");
        list.append("3");
        list.removeAt(2);
        expect(list.toString()).toEqual("( 1 ) -> ( 2 ) -> null");
    });

    test("removeAt throws error for invalid input", () => {
        const list = createLinkedList();
        expect(() => {
            list.removeAt(-1);
        }).toThrow(RangeError);
    });
});

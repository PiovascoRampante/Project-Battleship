import { cFormCheck, nextLtNextRt, nextTpNextBt } from "../src/tools.js"

describe("cFormCheck", () => {
    test("when argumen has correct format return true", () => {
        expect(cFormCheck(["a", 1])).toBe(true);
    })
    test("when argumen has incorrect format throw error", () => {
        expect(() => (cFormCheck(["a", "43"]))).toThrow("Invalid coors format");
    })
})

describe("nextRtNextLt", () => {

    test("the passed array contain coords on different row", () => {
        expect(() => (nextLtNextRt([["b", 3], ["c", 4]]))).toThrow("passed array isnt a row of hit");
    })

    test("the passed array contain only coords on the same row", () => {
        expect(nextLtNextRt([["b", 1], ["c", 1], ["d", 1]])).toEqual([["a", 1], ["e", 1]]);
    })

    test("the passed array contain a coord on 'a' column ", () => {
        expect(nextLtNextRt([["a", 1], ["c", 1]])).toEqual([["d", 1]]);
    })

        test("the passed array contain a coord on 'j' column ", () => {
        expect(nextLtNextRt([["i", 1], ["j", 1]])).toEqual([["h", 1]]);
    })
})

describe("nextUpNextDown", () => {

    test("the passed array contain coords on different columns", () => {
        expect(() => (nextTpNextBt([["b", 3], ["c", 4]]))).toThrow("passed array isnt a column of hit");
    })

    test("the passed array contain only coords on the same column", () => {
        expect(nextTpNextBt([["a", 2], ["a", 3], ["a", 4]])).toEqual([["a", 1], ["a", 5]]);
    })

    test("the passed array contain a coord on row 1", () => {
        expect(nextTpNextBt([["a", 1], ["a", 2]])).toEqual([["a", 3]]);
    })

        test("the passed array contain a coord on row 10", () => {
        expect(nextTpNextBt([["e", 9], ["e", 10]])).toEqual([["e", 8]]);
    })
})
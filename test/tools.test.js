import { cFormCheck, nextLtNextRt, nextTpNextBt, allCoord, nextAround } from "../src/tools.js"

// //mock game
// jest.mock("../src/main.js")
// import { game } from "../src/main.js";
// game.player.miss = [["a", 1]]


describe("cFormCheck", () => {
    test("when argumen has correct format return true", () => {
        expect(cFormCheck(["a", 1])).toBe(true);
    })
    test("when argumen has incorrect format throw error", () => {
        expect(() => (cFormCheck(["a", "43"]))).toThrow("Invalid coord format");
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

describe("allCoord", () => {

    test("return an array of valid coord", () => {

        const result = allCoord()

        expect(result).toEqual(
            expect.arrayContaining([
                expect.arrayContaining([
                    expect.stringMatching(/^[a-j]$/),
                    expect.any(Number)
                ])
            ])
        );

        result.forEach(item => {
            expect(item[1]).toBeGreaterThanOrEqual(1);
            expect(item[1]).toBeLessThanOrEqual(10);
        });
    });
})

describe("nextAround", () => {

    test("return coords on left,right,top,bottom", () => {
        expect(nextAround(["e", 3])).toEqual([["d", 3], ["f", 3], ["e", 2], ["e", 4]])
    })

    test("return coords on right,bottom", () => {
        expect(nextAround(["a", 1])).toEqual([["b", 1], ["a", 2]])
    })

    test("return coords on left,top", () => {
        expect(nextAround(["j", 10])).toEqual([["i", 10], ["j", 9]])
    })
})












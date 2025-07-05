import { cFormCheck } from "../src/tools.js"

describe("cFormCheck", () => {
    test("when argumen has correct format return true", () => {
        expect(cFormCheck(["a", 1])).toBe(true);
    })
    test("when argumen has incorrect format throw error", () => {
        expect(()=>(cFormCheck(["a", "43"]))).toThrow("Invalid coors format");
    })
})
import sum from "../services/sum.js";

test("sum function should return the sum of two numbers", () => {
    expect(sum(2, 2)).toBe(4);
    expect(sum(-1, 1)).toBe(0);
});

import { describe, expect, it } from "vitest";

const tricolor = (input: number[], l: number, r: number): number[] => {
    return input;
}

describe('tricolor', () => {
        it('reorders elements to according to the dutch flag assignment', () => {
            const input = [1, 3, 5, 8, 5, 7, 2, 3, 6];
            const a = 3, b = 5;
            tricolor(input, a, b);
    
            expect(input).toEqual([1, 2, 5, 3, 5, 3, 7, 6, 8]);
        });
    
        it("reorders elements which are sorted", () => {
            const input = [5, 4, 3, 2, 1];
            const a = 2, b = 4;
            tricolor(input, a, b);
            expect(input).toEqual([1, 4, 3, 2, 5])
        })
})
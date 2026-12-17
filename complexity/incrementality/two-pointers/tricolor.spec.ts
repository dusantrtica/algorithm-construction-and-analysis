import { describe, expect, it } from "vitest";

const tricolor = (input: number[], low: number, high: number): number[] => {

    const swap = (a: number, b: number) => {
        const tmp = input[a];
        input[a] = input[b];
        input[b] = tmp;
    }

    const n = input.length;
    let l = 0, r = n;
    let i = 0;
    while (i < r) {
        if (input[i] <= low) {
            swap(i, l);
            l++;
            i++;
        } else if (input[i] <= high) {
            i++;
        } else {
            swap(i, --r);
        }
    }

    console.log(input);

    return input;
}

describe('tricolor', () => {
    it("reorders elements which are sorted", () => {
        const input = [5, 4, 3, 2, 1];
        const a = 2, b = 4;
        tricolor(input, a, b);
        expect(input).toEqual([1,2,3,4,5]);
    });

    it('reorders elements to according to the dutch flag assignment', () => {
        const input = [1, 3, 5, 8, 5, 7, 2, 3, 6];
        const a = 3, b = 6;
        tricolor(input, a, b);

        expect(input).toEqual([
            1, 3, 3, 2, 5,
            5, 6, 7, 8
        ]);
    });
})
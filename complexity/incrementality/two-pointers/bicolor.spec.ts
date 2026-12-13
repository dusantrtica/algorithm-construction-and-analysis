import { describe, it, expect } from "vitest";

// dvobojka
const reorderArray = (input: number[]): number[] => {
    let i = 0, j = input.length - 1;
    while (i <= j) {
        while (input[i] % 2 === 0) {
            i++;
        }
        while (input[j] % 2 === 1) {
            j--;
        }

        if (i < j) {
            const tmp = input[i];
            input[i] = input[j];
            input[j] = tmp;
        }

    }
    console.log(input);
    return input;
}

describe('reorderArray', () => {
    it('sets firstly even and then odd elements', () => {
        expect(reorderArray([2, 5, 3, 6, 1, 8, 9, 10, 11, 4])).toEqual([2, 4, 10, 6, 8, 1, 9, 3, 11, 5])
    })
})

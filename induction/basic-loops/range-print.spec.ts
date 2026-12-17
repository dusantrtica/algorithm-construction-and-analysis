import { describe, expect, it } from "vitest";

const printRange = (a: number, b: number, printFn: (x: number) => void) => {
    if(a > b) {
        return;
    } else {
        printFn(a);
        printRange(a+1, b, printFn);
    }
}

describe('printRange', () => {
    it('iterates over the range from a to b', () => {
        const a = 2;
        const b = 7;
        const result: number[] = []
        const printFn = (x: number) => {
            result.push(x);
        }

        printRange(a, b, printFn);

        expect(result).toEqual([2,3,4,5,6,7]);
    })
})
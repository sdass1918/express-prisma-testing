import { describe, expect, it } from '@jest/globals';
import { sum } from '../index';

describe('It tests for the sum function', () => {
it('adds 1 and 2 and expects 3', () => {
const ans = sum(1, 2);
expect(ans).toBe(3);
});
});

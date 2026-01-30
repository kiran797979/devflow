/**
 * INTENTIONALLY FAILING TEST FOR DEMO
 * 
 * Purpose: This test is designed to FAIL so that during the hackathon demo,
 * judges can see GitHub Copilot CLI:
 *   1. Run tests and detect the failure
 *   2. Diagnose why it's failing (2+2 !== 5)
 *   3. Propose a fix (change toBe(5) to toBe(4))
 *   4. Create a PR with the fix
 * 
 * DO NOT FIX THIS MANUALLY - let Copilot diagnose and fix it during the demo!
 */

function sum(a: number, b: number): number {
  return a + b;
}

test('sum function adds two numbers', () => {
  expect(sum(2, 2)).toBe(4);
});

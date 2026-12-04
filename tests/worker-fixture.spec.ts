import { test, expect } from '../fixtures/test-fixtures';

test('Worker fixture test 1', async ({ workerLabel }) => {
    console.log(`Test 1 using ${workerLabel}`);
    expect(workerLabel).toContain('Worker-');
});

test('Worker fixture test 2', async ({ workerLabel }) => {
    console.log(`Test 2 using ${workerLabel}`);
    expect(workerLabel).toContain('Worker-');
});

test('Worker fixture test 3', async ({ workerLabel }) => {
    console.log(`Test 3 using ${workerLabel}`);
    expect(workerLabel).toContain('Worker-');
});
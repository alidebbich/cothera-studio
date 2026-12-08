// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { ExampleCreate, ExampleItem, ExampleList } from '@/lib/contracts/example';

describe('example shared contract', () => {
  it('ExampleCreate rejects an empty name and accepts a valid one', () => {
    expect(ExampleCreate.safeParse({ name: '' }).success).toBe(false);
    expect(ExampleCreate.safeParse({ name: 'Acme' }).success).toBe(true);
  });

  it('ExampleItem requires the server-generated id on top of the create fields', () => {
    expect(ExampleItem.safeParse({ name: 'Acme' }).success).toBe(false);
    expect(ExampleItem.safeParse({ id: 'x1', name: 'Acme' }).success).toBe(true);
  });

  it('ExampleList wraps an array of items and rejects id-less records', () => {
    expect(ExampleList.safeParse({ items: [] }).success).toBe(true);
    expect(ExampleList.safeParse({ items: [{ id: 'x1', name: 'Acme' }] }).success).toBe(true);
    expect(ExampleList.safeParse({ items: [{ name: 'Acme' }] }).success).toBe(false);
  });
});

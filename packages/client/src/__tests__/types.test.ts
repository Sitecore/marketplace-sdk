import { describe, it, expect } from 'vitest';
import { QueryOptions, MutationOptions } from '../types';
import { QueryKey, MutationKey } from '../sdk-types';

describe('Types', () => {
  it('should create a valid QueryOptions object', () => {
    const queryOptions: QueryOptions<QueryKey> = {
      params: undefined,
      timeoutMs: 1000,
    };

    expect(queryOptions.timeoutMs).toBe(1000);
  });

  it('should create a valid MutationOptions object', () => {
    const mutationOptions: MutationOptions<MutationKey> = {
      params: { itemId: 'page-1' },
      timeoutMs: 1000,
    };

    expect(mutationOptions.timeoutMs).toBe(1000);
  });
});
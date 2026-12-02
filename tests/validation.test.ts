import { describe, expect, it } from 'vitest';
import { DESCRIPTION_MAX_LENGTH, TITLE_MAX_LENGTH, validateTask } from '../src/validation';

describe('validateTask', () => {
  it('returns a trimmed value for valid input', () => {
    expect(validateTask('  Buy milk ', ' 2 litres ', 'low')).toEqual({
      value: { title: 'Buy milk', description: '2 litres', priority: 'low' },
      errors: {},
    });
  });

  it('requires a title', () => {
    const { value, errors } = validateTask('   ', '', 'medium');
    expect(value).toBeUndefined();
    expect(errors.title).toBe('Enter a title');
  });

  it('limits title and description length', () => {
    const { errors } = validateTask('a'.repeat(TITLE_MAX_LENGTH + 1), 'b'.repeat(DESCRIPTION_MAX_LENGTH + 1), 'high');
    expect(errors.title).toBeDefined();
    expect(errors.description).toBeDefined();
  });
});

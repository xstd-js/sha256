import { describe, expect, it } from 'vitest';
import { sha256 } from './sha256.js';

describe('sha256/function', () => {
  const hash = (input: string): string => {
    let output: string = '';
    const hash: Uint8Array = sha256(new TextEncoder().encode(input));
    for (let i = 0; i < hash.length; i++) {
      output += hash[i].toString(16).padStart(2, '0');
    }
    return output;
  };

  it('should return expected result', () => {
    expect(hash('Hello World !')).toEqual(
      '07f2bdef34ed16e3a1ba0dbb7e47b8fd981ce0ccb3e1bfe564d82c423cba7e47',
    );
  });
});

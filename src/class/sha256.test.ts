import { beforeEach, describe, expect, it } from 'vitest';
import { SHA256 } from './sha256.js';

describe('sha256/class', () => {
  let hash: SHA256;

  beforeEach(() => {
    hash = new SHA256();
  });

  it('should hash the data', () => {
    expect(
      hash.update(new TextEncoder().encode('Hello World !')).digest(new Uint8Array(32)),
    ).toEqual(
      new Uint8Array([
        7, 242, 189, 239, 52, 237, 22, 227, 161, 186, 13, 187, 126, 71, 184, 253, 152, 28, 224, 204,
        179, 225, 191, 229, 100, 216, 44, 66, 60, 186, 126, 71,
      ]),
    );
  });

  describe('properties', () => {
    describe('finished', () => {
      it('should be true when "finish" is called', () => {
        expect(hash.finished).toBe(false);
        hash.finish(new Uint8Array(32));
        expect(hash.finished).toBe(true);
      });
    });
  });

  describe('methods', () => {
    describe('clean', () => {
      it('should reset "finished" state', () => {
        hash.finish(new Uint8Array(32));
        expect(hash.finished).toBe(true);
        hash.clean();
        expect(hash.finished).toBe(false);
      });
    });

    describe('update', () => {
      it('should support multiple updates - strings', () => {
        expect(
          hash
            .update(new TextEncoder().encode('Hello'))
            .update(new TextEncoder().encode(' World !'))
            .digest(),
        ).toEqual(
          new Uint8Array([
            7, 242, 189, 239, 52, 237, 22, 227, 161, 186, 13, 187, 126, 71, 184, 253, 152, 28, 224,
            204, 179, 225, 191, 229, 100, 216, 44, 66, 60, 186, 126, 71,
          ]),
        );
      });

      it('should support multiple updates - bytes', () => {
        expect(
          hash.update(new Uint8Array(64).fill(0x61)).update(new Uint8Array(64).fill(0x61)).digest(),
        ).toEqual(
          new Uint8Array([
            104, 54, 207, 19, 186, 196, 0, 233, 16, 80, 113, 205, 106, 244, 112, 132, 223, 172, 173,
            78, 94, 48, 44, 148, 191, 237, 36, 224, 19, 175, 183, 62,
          ]),
        );
      });

      it('should support multiple updates - bytes - 2', () => {
        expect(
          hash.update(new Uint8Array(32).fill(0x61)).update(new Uint8Array(32).fill(0x61)).digest(),
        ).toEqual(
          new Uint8Array([
            255, 224, 84, 254, 122, 224, 203, 109, 198, 92, 58, 249, 182, 29, 82, 9, 244, 57, 133,
            29, 180, 61, 11, 165, 153, 115, 55, 223, 21, 70, 104, 235,
          ]),
        );
      });

      it('should support large data', () => {
        expect(hash.update(new Uint8Array(128).fill(0x61)).digest()).toEqual(
          new Uint8Array([
            104, 54, 207, 19, 186, 196, 0, 233, 16, 80, 113, 205, 106, 244, 112, 132, 223, 172, 173,
            78, 94, 48, 44, 148, 191, 237, 36, 224, 19, 175, 183, 62,
          ]),
        );
      });

      it('should throw if finished', () => {
        hash.finish(new Uint8Array(32));

        expect(() => hash.update(new Uint8Array())).toThrow();
      });
    });

    describe('finish', () => {
      it('should put existing data if finished', () => {
        hash.update(new Uint8Array(128).fill(0x61));

        expect(hash.digest()).toEqual(
          new Uint8Array([
            104, 54, 207, 19, 186, 196, 0, 233, 16, 80, 113, 205, 106, 244, 112, 132, 223, 172, 173,
            78, 94, 48, 44, 148, 191, 237, 36, 224, 19, 175, 183, 62,
          ]),
        );

        expect(hash.digest()).toEqual(
          new Uint8Array([
            104, 54, 207, 19, 186, 196, 0, 233, 16, 80, 113, 205, 106, 244, 112, 132, 223, 172, 173,
            78, 94, 48, 44, 148, 191, 237, 36, 224, 19, 175, 183, 62,
          ]),
        );
      });

      it('should support padding', () => {
        expect(hash.update(new Uint8Array(62).fill(0x61)).digest()).toEqual(
          new Uint8Array([
            245, 6, 137, 140, 199, 194, 224, 146, 249, 235, 159, 173, 174, 123, 165, 3, 131, 245,
            180, 106, 42, 79, 229, 89, 125, 187, 85, 58, 120, 152, 18, 104,
          ]),
        );
      });

      it('should throw output size mismatches', () => {
        expect(() => hash.finish(new Uint8Array(31))).toThrow();
      });
    });
  });
});

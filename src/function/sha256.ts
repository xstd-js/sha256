import { SHA256 } from '../class/sha256.js';
import { type Sha256Output } from '../types/sha-256-output.js';

/**
 * Compute SHA-256 hash of the given data.
 *
 * @param {Uint8Array} data The data to hash.
 * @return {Uint8Array} The hash digest.
 */
export function sha256(data: Uint8Array): Uint8Array;
export function sha256<GOutput extends Sha256Output>(data: Uint8Array, output: GOutput): GOutput;
export function sha256<GOutput extends Sha256Output>(
  data: Uint8Array,
  output: GOutput = new Uint8Array(32) as unknown as GOutput,
): GOutput {
  const hash = new SHA256().update(data);
  hash.digest<GOutput>(output);
  hash.clean();
  return output;
}

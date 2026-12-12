type Hash32 = (bytes: Uint8Array, seed: number) => number;

function rotateLeft(value: number, bits: number): number {
  return (value << bits) | (value >>> (32 - bits));
}

function readUint32LE(bytes: Uint8Array, offset: number): number {
  return (
    bytes[offset] |
    (bytes[offset + 1] << 8) |
    (bytes[offset + 2] << 16) |
    (bytes[offset + 3] << 24)
  );
}

// MurmurHash3 x86_32, as specified by Austin Appleby's public-domain reference.
function murmurBlock(value: number): number {
  return Math.imul(rotateLeft(Math.imul(value, 0xcc9e2d51), 15), 0x1b873593);
}

function murmur3(bytes: Uint8Array, seed: number): number {
  let hash = seed;
  let offset = 0;
  for (; offset + 4 <= bytes.length; offset += 4) {
    hash ^= murmurBlock(readUint32LE(bytes, offset));
    hash = (Math.imul(rotateLeft(hash, 13), 5) + 0xe6546b64) | 0;
  }

  let tail = 0;
  for (let index = offset; index < bytes.length; index++) {
    tail |= bytes[index] << ((index - offset) * 8);
  }
  hash ^= murmurBlock(tail);
  hash ^= bytes.length;
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return hash ^ (hash >>> 16);
}

const XX_PRIME_1 = 0x9e3779b1;
const XX_PRIME_2 = 0x85ebca77;
const XX_PRIME_3 = 0xc2b2ae3d;
const XX_PRIME_4 = 0x27d4eb2f;
const XX_PRIME_5 = 0x165667b1;

function xxHashRound(lane: number, word: number): number {
  return Math.imul(
    rotateLeft(lane + Math.imul(word, XX_PRIME_2), 13),
    XX_PRIME_1,
  );
}

// XXH32 uses four independent accumulators for full 16-byte stripes.
function xxHash32(bytes: Uint8Array, seed: number): number {
  let offset = 0;
  let hash = seed + XX_PRIME_5;
  if (bytes.length >= 16) {
    let lane1 = seed + XX_PRIME_1 + XX_PRIME_2;
    let lane2 = seed + XX_PRIME_2;
    let lane3 = seed;
    let lane4 = seed - XX_PRIME_1;
    for (; offset + 16 <= bytes.length; offset += 16) {
      lane1 = xxHashRound(lane1, readUint32LE(bytes, offset));
      lane2 = xxHashRound(lane2, readUint32LE(bytes, offset + 4));
      lane3 = xxHashRound(lane3, readUint32LE(bytes, offset + 8));
      lane4 = xxHashRound(lane4, readUint32LE(bytes, offset + 12));
    }
    hash =
      rotateLeft(lane1, 1) +
      rotateLeft(lane2, 7) +
      rotateLeft(lane3, 12) +
      rotateLeft(lane4, 18);
  }

  hash += bytes.length;
  for (; offset + 4 <= bytes.length; offset += 4) {
    hash += Math.imul(readUint32LE(bytes, offset), XX_PRIME_3);
    hash = Math.imul(rotateLeft(hash, 17), XX_PRIME_4);
  }
  for (; offset < bytes.length; offset++) {
    hash += Math.imul(bytes[offset], XX_PRIME_5);
    hash = Math.imul(rotateLeft(hash, 11), XX_PRIME_1);
  }
  hash = Math.imul(hash ^ (hash >>> 15), XX_PRIME_2);
  hash = Math.imul(hash ^ (hash >>> 13), XX_PRIME_3);
  return hash ^ (hash >>> 16);
}

function jenkinsOneAtATime(bytes: Uint8Array, seed: number): number {
  let hash = seed;
  for (const byte of bytes) {
    hash += byte;
    hash += hash << 10;
    hash ^= hash >>> 6;
  }
  hash += hash << 3;
  hash ^= hash >>> 11;
  return hash + (hash << 15);
}

function fnv1a(bytes: Uint8Array, seed: number): number {
  let hash = 0x811c9dc5 ^ seed;
  for (const byte of bytes) {
    hash = Math.imul(hash ^ byte, 0x01000193);
  }
  return hash;
}

function djb2(bytes: Uint8Array, seed: number): number {
  let hash = 5381 ^ seed;
  for (const byte of bytes) {
    hash = (Math.imul(hash, 33) + byte) | 0;
  }
  return hash;
}

function sdbm(bytes: Uint8Array, seed: number): number {
  let hash = seed;
  for (const byte of bytes) {
    hash = (Math.imul(hash, 65599) + byte) | 0;
  }
  return hash;
}

// Reflected IEEE CRC-32 with a seeded initial value.
function crc32(bytes: Uint8Array, seed: number): number {
  let hash = ~seed;
  for (const byte of bytes) {
    hash ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      const polynomial = hash & 1 ? 0xedb88320 : 0;
      hash = (hash >>> 1) ^ polynomial;
    }
  }
  return ~hash;
}

function dek(bytes: Uint8Array, seed: number): number {
  let hash = bytes.length ^ seed;
  for (const byte of bytes) {
    hash = rotateLeft(hash, 5) ^ byte;
  }
  return hash;
}

// Fixed row order keeps the first rows identical when replaying at greater depth.
// These algorithms and seeds illustrate collisions without modeling the
// independent draws from a pairwise-independent family in the CMS proof.
const rowHashes = [
  { algorithm: "murmur3", seed: 11, hash: murmur3 },
  { algorithm: "xxhash32", seed: 23, hash: xxHash32 },
  { algorithm: "jenkins", seed: 37, hash: jenkinsOneAtATime },
  { algorithm: "fnv1a", seed: 53, hash: fnv1a },
  { algorithm: "djb2", seed: 71, hash: djb2 },
  { algorithm: "sdbm", seed: 89, hash: sdbm },
  { algorithm: "crc32", seed: 107, hash: crc32 },
  { algorithm: "dek", seed: 127, hash: dek },
] as const satisfies readonly {
  algorithm: string;
  seed: number;
  hash: Hash32;
}[];

export type HashAlgorithm = (typeof rowHashes)[number]["algorithm"];

export interface RowHashMetadata {
  readonly algorithm: HashAlgorithm;
  readonly seed: number;
}

export const MAX_SKETCH_DEPTH = rowHashes.length;

export function describeRows(depth: number): readonly RowHashMetadata[] {
  return rowHashes.slice(0, depth).map(({ algorithm, seed }) => ({
    algorithm,
    seed,
  }));
}

export function hashRow(bytes: Uint8Array, rowIndex: number) {
  const { algorithm, seed, hash } = rowHashes[rowIndex];
  return { algorithm, seed, hash: hash(bytes, seed) >>> 0 };
}

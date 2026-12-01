export default function createId<T extends string>(type: T): `${T}-${number}` {
  const crypto = globalThis.crypto;
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  const randomNumber = array[0];
  return `${type}-${randomNumber}`;
}

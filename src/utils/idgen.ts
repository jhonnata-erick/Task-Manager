const chars = {
  numbers: "0123456789",
  letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  both: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
};
export const getCrypto = {
  numbers: (length: number) => {
    const type = "numbers";
    const alphabet = chars[type];
    return getRandom<number>(alphabet, length);
  },
  letters: (length: number) => {
    const type = "letters";
    const alphabet = chars[type];
    return getRandom(alphabet, length);
  },
  both: (length: number) => {
    const type = "both";
    const alphabet = chars[type];
    return getRandom(alphabet, length);
  },
};
function getRandom<T = string>(alphabet: string, length: number): T {
  if (!Number.isInteger(length) || length < 1) {
    throw new Error("Length must be a positive integer.");
  }

  const result = new Uint8Array(length);
  crypto.getRandomValues(result);

  return Array.from(result, (byte) => alphabet[byte % alphabet.length]).join(
    "",
  ) as T;
}

export const __ = Symbol("fill me in");

export function expectBlank(value) {
  if (value === __) {
    throw new Error("Fill in the blank: replace __ with the correct value.");
  }
  return value;
}

export function koan(name, fn) {
  test(name, fn);
}

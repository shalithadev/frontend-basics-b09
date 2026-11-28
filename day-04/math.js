// Module with mutiple functionalities use named exports

// Add 2 numbers
// Named exports
export function add(a, b) {
  return a + b;
}

// Subtract 2 numbers
// Named exports
export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

// Name object export
export const user = {
  name: "Hashan",
  age: 16,
  city: "Galle",
};

// export { user };

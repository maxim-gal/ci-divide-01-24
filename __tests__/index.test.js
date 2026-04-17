import { divide } from "../index.js";

test("divide positive numbers", () => {
  expect(divide(10, 2)).toEqual(5);
});

test("divide negative numbers", () => {
  expect(divide(-10, 2)).toEqual(-5);
  expect(divide(10, -2)).toEqual(-5);
  expect(divide(-10, -2)).toEqual(5);
});

test("divide by zero throws error", () => {
  expect(() => divide(5, 0)).toThrow("Деление на ноль невозможно");
});

test("divide floating point", () => {
  expect(divide(5, 2)).toBeCloseTo(2.5);
});
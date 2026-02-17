import { 
  sum,
  capitalize,
  reverseStr,
  calculator,
  caesarCipher,
  analyzeArray,
 } from "./functions.js";

test("adds 1 + 2 to equal 3", () => {
  expect(sum(1, 2)).toBe(3);
});

test("capitalizes the first character of a string", () => {
  expect(capitalize("vekii")).toBe("Vekii");
});

test("takes a string and returns it reversed", () => {
  expect(reverseStr("Vekii")).toBe("iikeV");
});

test("adds, subtracts, divides and multiplies two numbers", () => {
  expect(calculator.add(3, 2)).toBe(5);
  expect(calculator.subtract(3, 2)).toBe(1);
  expect(calculator.divide(6, 2)).toBe(3);
  expect(calculator.multiply(6, 2)).toBe(12);
});

test("takes a string and a shift factor and returns it with each character shifted", () => {
  expect(caesarCipher("abc", 1)).toMatch(/bcd/);
  expect(caesarCipher("xyz", 3)).toMatch(/abc/);
  expect(caesarCipher('HeLLo', 3)).toMatch(/KhOOr/);
  expect(caesarCipher('Hello, World!', 3)).toMatch(/Khoor, Zruog!/);
});

test("takes an array of numbers and returns an object with properties", () => {
  expect(analyzeArray([1,8,3,4,2,6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6
  });
});
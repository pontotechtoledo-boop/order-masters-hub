import { expect, test } from "bun:test";
import { describeDeviceLock, parsePattern, validateDeviceLock } from "./device-lock";

test("desenho precisa de pelo menos 4 pontos", () => {
  expect(validateDeviceLock("pattern", "1-2-3")).not.toBeNull();
  expect(validateDeviceLock("pattern", "1-2-5-8")).toBeNull();
});

test("desenho não repete ponto", () => {
  expect(validateDeviceLock("pattern", "1-2-1-5")).not.toBeNull();
});

test("PIN aceita somente números", () => {
  expect(validateDeviceLock("pin", "12a4")).not.toBeNull();
  expect(validateDeviceLock("pin", "1234")).toBeNull();
});

test("senha com letras e números é obrigatória quando escolhida", () => {
  expect(validateDeviceLock("text", "  ")).not.toBeNull();
  expect(validateDeviceLock("text", "abc123")).toBeNull();
});

test("sem senha e não liga não exigem valor", () => {
  expect(validateDeviceLock("none", "")).toBeNull();
  expect(validateDeviceLock("no_power", "")).toBeNull();
});

test("desenho é descrito na ordem dos pontos", () => {
  expect(parsePattern("1-5-9-6")).toEqual([1, 5, 9, 6]);
  expect(describeDeviceLock("pattern", "1-5-9-6")).toBe("Desenho (padrão): 1 → 5 → 9 → 6");
});

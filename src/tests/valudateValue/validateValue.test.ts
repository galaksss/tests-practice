import validateValue from "./validateValue";

describe("validateValue tests", () => {
  test("Корректное значение", () => {
    expect(validateValue(50)).toBe(true);
  });
  test("Значение больше 100", () => {
    expect(validateValue(100.1)).toBe(false);
  });
  test("Значение меньше 0", () => {
    expect(validateValue(-0.1)).toBe(false);
  });
  test("Верхняя граница", () => {
    expect(validateValue(100)).toBe(true);
  });
  test("Нижняя граница", () => {
    expect(validateValue(0)).toBe(true);
  });
});

import mapArrToStrings from "./mapArrToStrings";

describe(("mapArrToStrings tests"), () => {
  test(("Преобразование чисел в строки"), () => {
    expect(mapArrToStrings([1, 2, 3])).toEqual(["1", "2", "3"])
  })
})
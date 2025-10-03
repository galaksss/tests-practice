const mapArrToStrings = (array: any[]) => {
  return array.filter(element => Number.isInteger(element))
  .map(String)
}

export default mapArrToStrings;
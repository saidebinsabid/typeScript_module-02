{
  // Map Type

  const arrOfNumbers : number[] = [1, 5, 9];
  // const arrOfString : string[] = ["1", "5", "6"];
  const arrOfString : string[] = arrOfNumbers.map(number => number.toString());


  type AreaNumber = {
    height: number;
    width: number;
  };

  // type AreaString = {
  //   height: string;
  //   width: string;
  // }

  type AreaString<T> = {
    [key in  keyof T]: T[key]
  }
  const area1 : AreaString <{height: string; width: number}>={
    height: "100",
    width: 50
  }
}
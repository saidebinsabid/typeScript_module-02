{
  // Generic Type
  type GenericArray<T> = Array<T>
  // const rollNumbers : number[] = [3, 6, 8];
  const rollNumbers : GenericArray<number> = [3, 6, 8];
  // const mentors: string [] = ["Sabid", "Sakib", "Topu"];
  const mentors: Array<string> = ["Sabid", "Sakib", "Topu"];

  // const boolArr: boolean [] = [true, false];
  const boolArr: Array <boolean> = [true, false];

  const add = (x: number, y: number) => x + y;
  add(30, 40);
}
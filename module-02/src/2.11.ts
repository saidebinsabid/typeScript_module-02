{
  // Utility Types

  type Person = {
    name: string;
    age: number;
    email?: string;
    contactNo: string;
  }
  type NameAge = Pick<Person, "name" | "age">

  // Omit

  type ContactInfo = Omit<Person, "name" | "age">


  // Required

  type PersonRequired = Required<Person>

  // Partial

  type PersonPartial = Partial<Person>

  // ReadyOnly
  type PersonReadonly = Readonly<Person>

  const Person1: PersonReadonly = {
    name: "Mr. X",
    age: 200,
    contactNo: "017"
  }
  // Person1.name = "Mr. Yz"

  // Record Type

  // type MyObj = {
  //   a: string,
  //   b: string
  // }

  type MyObj = Record <string, string>

  const EmptyObj : Record<string, unknown> = {}
  
  const Obj1: MyObj ={
    a: "aa",
    b: "bb",
    c: "cc"
  }
}
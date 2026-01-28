{
  // Function with Generics


  const createArray = (param : string): string[]=>{
    return [param]
  }
  const createArrayGeneric = <T>(param : T): T[]=>{
    return [param]
  }
  const res1 = createArray('Bangladesh')
  const resGeneric = createArrayGeneric<boolean>(true)
  type User = {
    id: number,
    name: string
  }
  const resGenericObj = createArrayGeneric<User>({id: 222, name: "Sabid"})



   const createArrayTuple= <T, Q>(param1 : T, param2: Q): [T, Q]=>{
    return [param1, param2]
  }
  const res10 = createArrayTuple<string, number>('Bangladesh', 222)


  const addCourseToStudent = <T>(student:  T) => {
    const course = "Next level Web Development"

    return{
    ...student,
    course
  }
  }
  const student1 = addCourseToStudent({name: "Mr.X", email: "x@gmail.com", dev: "Next level"})
  const student2 = addCourseToStudent({name: "Mr.Y", email: "y@gmail.com", dev: "Next level", hasWatch: "Apple"})
  
}
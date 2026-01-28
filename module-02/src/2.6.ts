{
  // Constraints

  const addCourseToStudent = <T extends {id: number; name: string, email: string}>(student:  T) => {
    const course = "Next level Web Development"

    return{
    ...student,
    course
  }
  }
  const student1 = addCourseToStudent<{
    
    id: number;
    name: string;
    email: string;
    dev: string;

  }>({id: 232, name: "Mr.X", email: "x@gmail.com", dev: "Next level"})
  const student2 = addCourseToStudent({id: 345, name: "Mr.Y", email: "y@gmail.com", dev: "Next level", hasWatch: "Apple"})
  const student3 = addCourseToStudent({id: 345, name: "Mr.z", email: "z@gmail.com", dev: "Next level", hasWatch: "Apple"})
}
{
  // Generic Constraint with key operator

  type Vehicle = {
    bike: string;
    car: string;
    ship: string
  }
  type Owner = "bike" | "car" | "ship";
  type Owner2 = keyof Vehicle

  const getPropertyValue= <X, Y extends keyof X>(obj : X, key: Y)=>{
    return obj[key];
  }
   const user = {
    name: "Mr. X", 
    age: 26, 
    address: 'Dhaka'
  }
  const car = {
    model: "Toyota",
    year: 200
  }

  const res = getPropertyValue(user, "name")



 
  
}
{
  // Conditional Type

  type a1 = null
  type b1 = undefined
  type x = a1 extends null ? true : false //conditional type

  type y = a1 extends null ? true : b1 extends undefined ? undefined : any;
  
  type Sheikh = {
    bike: string;
    car: string;
    ship: string;
  }

  type checkVehicle <T> = T extends keyof Sheikh ? true : false;

  type hasBike = checkVehicle<"car">
}
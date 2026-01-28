{
  // interface --> generic

  type EmilWatch ={
    brand: string;
    model: string;
    display: string;
  }

  interface Developer<T, X = null> {
    name: string;
    computer: {
      brand: string;
      model: string;
      releaseYear: number 
    }
    smartWatch: T;
    bike? : X
  }

  interface Apple {
    
    brand: string;
    model: string;
    heartTrack: boolean;
    sleepTrack: boolean;
  
  }

  interface Bike {
    brand: string;
    model: string;
    releaseDate: string;
  }
  const richDeveloper: Developer<Apple, Bike> ={
    name: "Sabid",
    computer: {
      brand: "Hp",
      model: "X-255R",
      releaseYear: 2026
    },
    smartWatch:{
      brand: "Emilab",
      model: "kW66",
      heartTrack: true,
      sleepTrack: true
    },
    bike:{
    brand: "Yamaha",
    model: "r15",
    releaseDate: "2016"
    }
  }
  const poorDeveloper: Developer<EmilWatch, null> ={
    name: "Persian",
    computer: {
      brand: "Asus",
      model: "X-255R",
      releaseYear: 2013
    },
    smartWatch:{
      brand: "Apple",
      model: "kW66",
      display: 'OLED'
    } 
  }
}
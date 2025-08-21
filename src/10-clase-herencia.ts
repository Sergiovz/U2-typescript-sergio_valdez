class Car3 {
  make: string;

  constructor(make: string) {
    this.make = make;
  }

  drive() {
    console.log(`Driving a ${this.make}`);
  }

  getMake(): string {
    return this.make;
  }
}

class ElectricCar extends Car3 {
  batteryLife: number;

  constructor(make: string, batteryLife: number) {
    super(make); // Llama al constructor de la clase base Car
    this.batteryLife = batteryLife;
  }

  charge() {
    console.log(`Charging the ${this.make} for ${this.batteryLife} hours`);
  }
}

const tesla = new ElectricCar("Tesla", 8);
tesla.drive();
tesla.charge();

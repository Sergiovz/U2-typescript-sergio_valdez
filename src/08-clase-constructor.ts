class Car1 {
  make: string;

  constructor(make: string) {
    this.make = make;
  }

  drive() {
    console.log(`Driving a ${this.make}}`);
  }
}

const toyota = new Car1("Toyota");

toyota.drive();

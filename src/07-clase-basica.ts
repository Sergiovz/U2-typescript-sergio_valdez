class Car {
  make: string = "Fiat";

  drive() {
    console.log(`Driving a ${this.make}`);
  }
}

const fiat = new Car();
fiat.drive();
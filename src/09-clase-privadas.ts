class Car2 {
  private make: string = "Fiat";

  constructor(make: string) {
    this.make = make;
  }

  drive() {
    console.log(`Driving a ${this.make}}`);
  }

  getMake(): string {
    return this.make;
  }
}

const nissan = new Car2("Nissan");
nissan.drive();

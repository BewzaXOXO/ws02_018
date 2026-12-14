class Vehicle {
    protected brand: string;
    protected speed: number = 0;

    constructor(brand: string) {
        this.brand = brand;
    }

    accelerate(amount: number): void {
        this.speed += amount;
        console.log(`Speed: ${this.speed}`);
    }

    getSpeed(): number {
        return this.speed;
    }
}

class ElectricCar extends Vehicle {
    private battery: number = 100;

    constructor(brand: string) {
        super(brand);
    }

    override accelerate(amount: number): void {
        if (this.battery <= 0) {
            console.log("Batteryหมด! ไม่สามารถเร่งได้");
            return;
        }

        this.speed += amount;

        this.battery -= 10;

        console.log(`Speed: ${this.speed}`);
        console.log(`Battery: ${this.battery}%`);
    }

    charge(): void {
        this.battery = 100;
        console.log("Charging complete! Battery: 100%");
    }
}

const myCar = new ElectricCar("Tesla");

console.log("Brand:", "Tesla");
myCar.accelerate(20);
myCar.accelerate(30);
console.log("Current Speed:", myCar.getSpeed());
myCar.charge();
myCar.accelerate(40);
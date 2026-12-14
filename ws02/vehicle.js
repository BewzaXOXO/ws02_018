"use strict";
class Vehicle {
    brand;
    speed = 0;
    constructor(brand) {
        this.brand = brand;
    }
    accelerate(amount) {
        this.speed += amount;
        console.log(`Speed: ${this.speed}`);
    }
    getSpeed() {
        return this.speed;
    }
}
class ElectricCar extends Vehicle {
    battery = 100;
    constructor(brand) {
        super(brand);
    }
    accelerate(amount) {
        if (this.battery <= 0) {
            console.log("Batteryหมด! ไม่สามารถเร่งได้");
            return;
        }
        this.speed += amount;
        this.battery -= 10;
        console.log(`Speed: ${this.speed}`);
        console.log(`Battery: ${this.battery}%`);
    }
    charge() {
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

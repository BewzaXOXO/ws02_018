class AirConditioner {
    private _temperature: number;
    private _isOn: boolean;

    constructor() {
        this._temperature = 25;
        this._isOn = false;
    }

    public turnOn(): void {
        this._isOn = true;
        console.log("เปิดเครื่องปรับอากาศแล้ว");
    }

    public turnOff(): void {
        this._isOn = false;
        console.log("ปิดเครื่องปรับอากาศแล้ว");
    }

    public setTemperature(temp: number): void {
        if (!this._isOn) {
            console.log("กรุณาเปิดเครื่องปรับอากาศก่อน");
            return;
        }

        if (temp < 16 || temp > 30) {
            console.log("อุณหภูมิต้องอยู่ระหว่าง 16 - 30 องศาเซลเซียส");
            return;
        }

        this._temperature = temp;
        console.log(`ปรับอุณหภูมิเป็น ${this._temperature} องศาเซลเซียส`);
    }

    get status(): string {
        if (this._isOn) {
            return `เปิดอยู่ (${this._temperature}°C)`;
        }
        return "ปิดอยู่";
    }
}

const air1 = new AirConditioner();

console.log(air1.status);
air1.turnOn();
air1.setTemperature(20);
console.log(air1.status);
air1.setTemperature(35);
air1.turnOff();
console.log(air1.status);
interface IShippingProvider{
    name: string;
    calculateFee(kg: number): number;
}

class ThailandPost implements IShippingProvider {
    public name: string = "ไปรษณีย์ไทย";
    calculateFee(kg: number): number {
        return 40 + kg * 5;
    }
}

class KerryExpress implements IShippingProvider {
    public name: string = "Kerry Express";
    calculateFee(kg: number): number {
    return 25 + kg * 10;
    }
}

class GrabExpress implements IShippingProvider {
    public name: string = "Grab Express";
    calculateFee(kg: number): number {
    return 50 + kg * 12;
    }
}

function showAllShippingFee(kg:number, providers: IShippingProvider[]): void {
    console.log(`ค่าส่งสินค้าสำหรับน้ำหนัก ${kg} กิโลกรัม:`);
    for (const providor of providers){
        const fee = providor.calculateFee(kg);
        console.log(`- ${providor.name}: ${fee.toFixed(2)} บาท`)
    }
}

const shippingOptions: IShippingProvider[] = [
    new ThailandPost(),
    new KerryExpress(),
    new GrabExpress()
]

showAllShippingFee(5, shippingOptions);

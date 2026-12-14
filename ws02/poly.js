"use strict";
class ThailandPost {
    name = "ไปรษณีย์ไทย";
    calculateFee(kg) {
        return 40 + kg * 5;
    }
}
class KerryExpress {
    name = "Kerry Express";
    calculateFee(kg) {
        return 25 + kg * 10;
    }
}
class GrabExpress {
    name = "Grab Express";
    calculateFee(kg) {
        return 50 + kg * 12;
    }
}
function showAllShippingFee(kg, providers) {
    console.log(`ค่าส่งสินค้าสำหรับน้ำหนัก ${kg} กิโลกรัม:`);
    for (const providor of providers) {
        const fee = providor.calculateFee(kg);
        console.log(`- ${providor.name}: ${fee.toFixed(2)} บาท`);
    }
}
const shippingOptions = [
    new ThailandPost(),
    new KerryExpress(),
    new GrabExpress()
];
showAllShippingFee(5, shippingOptions);

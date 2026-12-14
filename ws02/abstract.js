"use strict";
class PromptPayGateway {
    pay(amount) {
        this.generateQR(amount);
        this.verifyBank();
        console.log(`ชำระเงินผ่าน PromptPay จำนวนเงิน ${amount} บาท`);
        return true;
    }
    generateQR(amount) {
        console.log(`สร้าง QR code เพื่อชำระเงินผ่าน Promptpay จำนวนเงิน ${amount} บาท`);
    }
    verifyBank() {
        console.log(`ตวรจสอบการชำระเงินกับทางธนาคารผ่าน PromyPay`);
    }
}
class CreditCardGateway {
    cardNumber;
    constructor(cardNumber) {
        this.cardNumber = cardNumber;
    }
    pay(amount) {
        this.validataCard();
        console.log(`ชำระเงินด้วยบัตรเครดิต ${this.cardNumber} จำนวนเงิน ${amount} บาท`);
        return true;
    }
    validataCard() {
        console.log(`ตรวจสอบวงเงินบัตรเครดิต $(this.cardNumber)`);
    }
}
const pay1 = new PromptPayGateway();
pay1.pay(200);
const pay2 = new PromptPayGateway();
pay2.pay(1500);

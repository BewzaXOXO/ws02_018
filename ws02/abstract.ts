interface IPaymentGateway{
    pay(amount: number): boolean;
}

class PromptPayGateway implements IPaymentGateway{
    public pay(amount: number): boolean {
        this.generateQR(amount);
        this.verifyBank();
        console.log(`ชำระเงินผ่าน PromptPay จำนวนเงิน ${amount} บาท`);
        return true;
    }
    private generateQR(amount: number):void{
        console.log(`สร้าง QR code เพื่อชำระเงินผ่าน Promptpay จำนวนเงิน ${amount} บาท`);
    }
    private verifyBank():void {
        console.log(`ตวรจสอบการชำระเงินกับทางธนาคารผ่าน PromyPay`);
    }
}

class CreditCardGateway implements IPaymentGateway{
    constructor(private cardNumber:string) {}
    public pay(amount: number): boolean {
        this.validataCard();
        console.log(`ชำระเงินด้วยบัตรเครดิต ${this.cardNumber} จำนวนเงิน ${amount} บาท`);
        return true;
    }
    private validataCard():void{
        console.log(`ตรวจสอบวงเงินบัตรเครดิต $(this.cardNumber)`);
    }
}

const pay1 = new PromptPayGateway();
pay1.pay(200);

const pay2 = new PromptPayGateway();
pay2.pay(1500);
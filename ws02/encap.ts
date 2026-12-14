class BankAccount{
    // propertise
    public readonly accountName: string;
    private _balance: number;
    // method
    constructor(a:string, b:number) {
        this.accountName = a;
        this._balance = b;
    }
    // getter
    get balance(): number{
        return this._balance;
    }
    // method ฝากเงิน
    public deposit(amount:number):void {
        if(amount<0){
            console.log("จำนวนเงินฝากต้องมากกว่า 0 บาท");
            return;
        }
        this._balance += amount;
        console.log(`ฝากเงิน ${amount} บาท | ยอดเงินคงเหลือ ${this.balance} บาท`);
    }
    // method
    public withdraw(amount:number):void{
        if(amount<=0){
            console.log("ไม่สามรถถอนเงินด้วยจำนวนน้อยกว่า 0");
            return;
        }
        if(this._balance < amount){
            console.log("ไม่สามารถถอนเงินออกจากบัญชีได้");
            return;
        }
        this._balance -= amount;
        console.log(`ถอนเงิน ${amount} บาท | ยอดเงินคงเหลือ ${this.balance} บาท`);

    }
}

const acc1 = new BankAccount("Suisui", 1000);
console.log(acc1.accountName);
console.log(acc1.balance);
acc1.deposit(2000);
acc1.withdraw(5000);
acc1.withdraw(1500);

const acc2 = new BankAccount("yungyung", 2000);
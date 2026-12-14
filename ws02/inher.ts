class BaseAlert {
    protected createdAt: string;
    constructor(protected title: string, protected message: string){
        this.createdAt = new Date().toLocaleTimeString();
    }
    protected getHeader():string{
        return `[${this.createdAt}] ${this.title}`;
    }
    public show():void {
        console.log(`${this.getHeader()}: ${this.message}`);
    }
}

class ErrorAlert extends BaseAlert {
    private errorCode: number;
    constructor(title: string, message: string, errorCode: number){
        super(title, message);
        this.errorCode = errorCode;
    }
    public override show(): void {
        console.log(`[ERROR ${this.errorCode}]  ${this.getHeader()} -> ${this.message}`)
    }
}

class SuccessAlert extends BaseAlert {
    public override show(): void {
        console.log(`[SUCCESS] ${this.getHeader()} -> ${this.message}`);
    }
}

const alert1 = new BaseAlert("ข้อความเตือนทั่วไป","นี่คือข้อความการแจ้งเตือนทั่วไป");
alert1.show();

const alert2 = new SuccessAlert("Save Completed", "บันทึกข้อมูลเรีบยร้อยแล้ว");
alert2.show();

const alert3 = new ErrorAlert("Server Error", "เชื่อมต่อกับฐานข้อมูลล้มเหลว", 501);
alert3.show();
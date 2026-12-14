"use strict";
class BaseAlert {
    title;
    message;
    createdAt;
    constructor(title, message) {
        this.title = title;
        this.message = message;
        this.createdAt = new Date().toLocaleTimeString();
    }
    getHeader() {
        return `[${this.createdAt}] ${this.title}`;
    }
    show() {
        console.log(`${this.getHeader()}: ${this.message}`);
    }
}
class ErrorAlert extends BaseAlert {
    errorCode;
    constructor(title, message, errorCode) {
        super(title, message);
        this.errorCode = errorCode;
    }
    show() {
        console.log(`[ERROR ${this.errorCode}]  ${this.getHeader()} -> ${this.message}`);
    }
}
class SuccessAlert extends BaseAlert {
    show() {
        console.log(`[SUCCESS] ${this.getHeader()} -> ${this.message}`);
    }
}
const alert1 = new BaseAlert("ข้อความเตือนทั่วไป", "นี่คือข้อความการแจ้งเตือนทั่วไป");
alert1.show();
const alert2 = new SuccessAlert("Save Completed", "บันทึกข้อมูลเรีบยร้อยแล้ว");
alert2.show();
const alert3 = new ErrorAlert("Server Error", "เชื่อมต่อกับฐานข้อมูลล้มเหลว", 501);
alert3.show();

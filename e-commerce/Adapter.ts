interface PaymentGateway{
    processPayment(amount:number):boolean;
}

//Source SDK create

class PaytmAPI{
    pay(amount:number){
        console.log(`Payment is successfully transferred ${amount} on paytm`);
        return true;
    }
}

class PhonePayAPI{
    send(request:{amount:number}){
        console.log(`Payment is successfully transferred ${request.amount} on Phone Pe`);
        return true;
    }
}

class GPayAPI{
    sendPayment(amount:number, currency:string){
        console.log(`Payment is successfully transferred ${amount} ${currency} on Gpay`);
        return true;
    }
}

//Source Adapter created
class PaytmAdapter implements PaymentGateway{
    private paytm = new PaytmAPI();

    processPayment(amount: number): boolean {
        return this.paytm.pay(amount);
    }
}

class PhonePayAdapter implements PaymentGateway{
    private phonePe = new PhonePayAPI();

    processPayment(amount: number): boolean {
        return this.phonePe.send({amount});
    }
}

class GpayAdapter implements PaymentGateway{
    private gPay = new GPayAPI();

    processPayment(amount: number): boolean {
        return this.gPay.sendPayment(amount, "INR");
    }
}
//create Client Service
class CheckoutService{
    constructor(private gateway: PaymentGateway){}
    makePayment(amount){
        const success = this.gateway.processPayment(amount);
        if(success) console.log("Payment transaction successfully");
        else console.log("Payment Transaction Failed");
    }
}

const paytm = new CheckoutService(new PaytmAdapter());
paytm.makePayment(5000);

const phonePe = new CheckoutService(new PhonePayAdapter());
phonePe.makePayment(15000);

const gPay = new CheckoutService(new GpayAdapter());
gPay.makePayment(30000);
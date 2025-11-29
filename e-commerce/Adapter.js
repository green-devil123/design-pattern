//Source SDK create
var PaytmAPI = /** @class */ (function () {
    function PaytmAPI() {
    }
    PaytmAPI.prototype.pay = function (amount) {
        console.log("Payment is successfully transferred ".concat(amount, " on paytm"));
        return true;
    };
    return PaytmAPI;
}());
var PhonePayAPI = /** @class */ (function () {
    function PhonePayAPI() {
    }
    PhonePayAPI.prototype.send = function (request) {
        console.log("Payment is successfully transferred ".concat(request.amount, " on Phone Pe"));
        return true;
    };
    return PhonePayAPI;
}());
var GPayAPI = /** @class */ (function () {
    function GPayAPI() {
    }
    GPayAPI.prototype.sendPayment = function (amount, currency) {
        console.log("Payment is successfully transferred ".concat(amount, " ").concat(currency, " on Gpay"));
        return true;
    };
    return GPayAPI;
}());
//Source Adapter created
var PaytmAdapter = /** @class */ (function () {
    function PaytmAdapter() {
        this.paytm = new PaytmAPI();
    }
    PaytmAdapter.prototype.processPayment = function (amount) {
        return this.paytm.pay(amount);
    };
    return PaytmAdapter;
}());
var PhonePayAdapter = /** @class */ (function () {
    function PhonePayAdapter() {
        this.phonePe = new PhonePayAPI();
    }
    PhonePayAdapter.prototype.processPayment = function (amount) {
        return this.phonePe.send({ amount: amount });
    };
    return PhonePayAdapter;
}());
var GpayAdapter = /** @class */ (function () {
    function GpayAdapter() {
        this.gPay = new GPayAPI();
    }
    GpayAdapter.prototype.processPayment = function (amount) {
        return this.gPay.sendPayment(amount, "INR");
    };
    return GpayAdapter;
}());
//create Client Service
var CheckoutService = /** @class */ (function () {
    function CheckoutService(gateway) {
        this.gateway = gateway;
    }
    CheckoutService.prototype.makePayment = function (amount) {
        var success = this.gateway.processPayment(amount);
        if (success)
            console.log("Payment transaction successfully");
        else
            console.log("Payment Transaction Failed");
    };
    return CheckoutService;
}());
var paytm = new CheckoutService(new PaytmAdapter());
paytm.makePayment(5000);
var phonePe = new CheckoutService(new PhonePayAdapter());
phonePe.makePayment(15000);
var gPay = new CheckoutService(new GpayAdapter());
gPay.makePayment(30000);

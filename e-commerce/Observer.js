var OrderService = /** @class */ (function () {
    function OrderService() {
        this.observers = [];
    }
    OrderService.prototype.addObserver = function (observer) {
        this.observers.push(observer);
    };
    OrderService.prototype.removeObserver = function (observer) {
        this.observers = this.observers.filter(function (o) { return o !== observer; });
    };
    OrderService.prototype.setStatus = function (newStatus) {
        this.status = newStatus;
        this.notifyObservers();
    };
    OrderService.prototype.notifyObservers = function () {
        for (var _i = 0, _a = this.observers; _i < _a.length; _i++) {
            var observer = _a[_i];
            observer.update(this.status);
        }
    };
    return OrderService;
}());
var EmailService = /** @class */ (function () {
    function EmailService() {
    }
    EmailService.prototype.update = function (status) {
        console.log("Email update : ".concat(status));
    };
    return EmailService;
}());
var SMSService = /** @class */ (function () {
    function SMSService() {
    }
    SMSService.prototype.update = function (status) {
        console.log("SMS update : ".concat(status));
    };
    return SMSService;
}());
var WhatsAppService = /** @class */ (function () {
    function WhatsAppService() {
    }
    WhatsAppService.prototype.update = function (status) {
        console.log("WhatsApp update : ".concat(status));
    };
    return WhatsAppService;
}());
var order = new OrderService();
order.addObserver(new EmailService());
order.addObserver(new SMSService());
order.addObserver(new WhatsAppService());
order.setStatus("Packaging");
console.log("\n");
order.setStatus("Shipping");
console.log("\n");
order.setStatus("Out for Delievery");
console.log("\n");
order.setStatus("Delievery");

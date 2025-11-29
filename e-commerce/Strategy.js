//concrete Discounts 
var FlatDiscount = /** @class */ (function () {
    function FlatDiscount(flat) {
        this.flat = flat;
    }
    FlatDiscount.prototype.applyDiscount = function (amount) {
        return amount - this.flat;
    };
    return FlatDiscount;
}());
var PercentageDiscount = /** @class */ (function () {
    function PercentageDiscount(percentage) {
        this.percentage = percentage;
    }
    PercentageDiscount.prototype.applyDiscount = function (amount) {
        return amount - (amount * this.percentage / 100);
    };
    return PercentageDiscount;
}());
var BOGO = /** @class */ (function () {
    function BOGO() {
    }
    BOGO.prototype.applyDiscount = function (amount) {
        return amount / 2;
    };
    return BOGO;
}());
var Checkout = /** @class */ (function () {
    function Checkout() {
    }
    Checkout.prototype.setDiscountStrategy = function (strategy) {
        this.strategy = strategy;
    };
    Checkout.prototype.calculate = function (amount) {
        return this.strategy.applyDiscount(amount);
    };
    return Checkout;
}());
var checkout = new Checkout();
checkout.setDiscountStrategy(new FlatDiscount(500));
console.log(checkout.calculate(10000));
checkout.setDiscountStrategy(new PercentageDiscount(10));
console.log(checkout.calculate(10000));
checkout.setDiscountStrategy(new BOGO());
console.log(checkout.calculate(10000));

var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
//Concrete Compponent Base Price
var BasePrice = /** @class */ (function () {
    function BasePrice(price) {
        this.price = price;
        this.price = price;
    }
    BasePrice.prototype.getPrice = function () {
        return this.price;
    };
    return BasePrice;
}());
//Abtract Decorator
var PriceDecorator = /** @class */ (function () {
    function PriceDecorator(component) {
        this.component = component;
    }
    PriceDecorator.prototype.getPrice = function () {
        return this.component.getPrice();
    };
    return PriceDecorator;
}());
//Packaging charge +20
var PackagingDecorator = /** @class */ (function (_super) {
    __extends(PackagingDecorator, _super);
    function PackagingDecorator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    PackagingDecorator.prototype.getPrice = function () {
        return _super.prototype.getPrice.call(this) + 20;
    };
    return PackagingDecorator;
}(PriceDecorator));
//GST charge 18%
var GSTDecorator = /** @class */ (function (_super) {
    __extends(GSTDecorator, _super);
    function GSTDecorator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    GSTDecorator.prototype.getPrice = function () {
        return _super.prototype.getPrice.call(this) * 1.18;
    };
    return GSTDecorator;
}(PriceDecorator));
//charge Delievery +100
var DelieveryDecorator = /** @class */ (function (_super) {
    __extends(DelieveryDecorator, _super);
    function DelieveryDecorator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DelieveryDecorator.prototype.getPrice = function () {
        return _super.prototype.getPrice.call(this) + 100;
    };
    return DelieveryDecorator;
}(PriceDecorator));
//Gifting charge +50
var GiftingDecorator = /** @class */ (function (_super) {
    __extends(GiftingDecorator, _super);
    function GiftingDecorator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    GiftingDecorator.prototype.getPrice = function () {
        return _super.prototype.getPrice.call(this) + 50;
    };
    return GiftingDecorator;
}(PriceDecorator));
var price = new BasePrice(500);
price = new GSTDecorator(price); //590
price = new PackagingDecorator(price); //610
price = new DelieveryDecorator(price); //710
price = new GiftingDecorator(price); //760
console.log(price.getPrice()); //760

var Electronics = /** @class */ (function () {
    function Electronics(name, price) {
        this.name = name;
        this.price = price;
    }
    Electronics.prototype.getDetails = function () {
        return "".concat(this.name, " | Electronics : ").concat(this.price);
    };
    return Electronics;
}());
var Groceries = /** @class */ (function () {
    function Groceries(name, price) {
        this.name = name;
        this.price = price;
    }
    Groceries.prototype.getDetails = function () {
        return "".concat(this.name, " | Groceries : ").concat(this.price);
    };
    return Groceries;
}());
var Clothing = /** @class */ (function () {
    function Clothing(name, price) {
        this.name = name;
        this.price = price;
    }
    Clothing.prototype.getDetails = function () {
        return "".concat(this.name, " | Clothing : ").concat(this.price);
    };
    return Clothing;
}());
var ProductFactory = /** @class */ (function () {
    function ProductFactory() {
    }
    ProductFactory.createProduct = function (type, name, price) {
        switch (type.toLowerCase()) {
            case "electronics":
                return new Electronics("TV", 14000);
                break;
            case "clothing":
                return new Clothing("T-shirts", 1400);
                break;
            case "groceries":
                return new Groceries("Pepper", 140);
                break;
            default:
                throw new Error("Type not found");
                break;
        }
    };
    return ProductFactory;
}());
var p1 = ProductFactory.createProduct("electronics", "TV", 14000);
console.log(p1.getDetails());
var p2 = ProductFactory.createProduct("clothing", "T-shirts", 1400);
console.log(p2.getDetails());
var p3 = ProductFactory.createProduct("groceries", "Pepper", 140);
console.log(p3.getDetails());

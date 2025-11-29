//Create a Order Class or interface
var Order = /** @class */ (function () {
    function Order() {
    }
    Order.prototype.showDetails = function () {
        console.log(this);
    };
    return Order;
}());
//Create Builder
var OrderBuilder = /** @class */ (function () {
    function OrderBuilder(userId) {
        this.order = new Order();
        this.order.userId = userId;
        this.order.products = [];
    }
    OrderBuilder.prototype.addProducts = function (product) {
        this.order.products.push(product);
        return this;
    };
    OrderBuilder.prototype.addAddress = function (address) {
        this.order.address = address;
        return this;
    };
    OrderBuilder.prototype.addCoupon = function (coupon) {
        this.order.coupon = coupon;
        return this;
    };
    OrderBuilder.prototype.addDeliveryType = function (type) {
        this.order.deliveryType = type;
        return this;
    };
    OrderBuilder.prototype.addPaymentMethod = function (method) {
        this.order.paymentMethod = method;
        return this;
    };
    OrderBuilder.prototype.addInstruction = function (instruction) {
        this.order.instructions = instruction;
        return this;
    };
    OrderBuilder.prototype.build = function () {
        return this.order;
    };
    return OrderBuilder;
}());
//Client Service
var buildOrder = new OrderBuilder("USER 101")
    .addProducts("Iphone")
    .addProducts("Clothes")
    .addAddress("Gurugram")
    .addInstruction("Packing")
    .addDeliveryType("Express")
    .addPaymentMethod("UPI")
    .build();
buildOrder.showDetails();

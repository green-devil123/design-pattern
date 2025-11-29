//Create a Order Class or interface
class Order{
    userId!: string;
    products!: string[];
    address!:string;
    coupon?:string;
    deliveryType?:string;
    paymentMethod?:string;
    instructions?:string;

    showDetails(){
        console.log(this);
    }
}

//Create Builder
class OrderBuilder{
    private order:Order;
    constructor(userId:string){
        this.order = new Order();
        this.order.userId = userId;
        this.order.products = [];
    }

    addProducts(product:string){
        this.order.products.push(product);
        return this
    }

    addAddress(address:string){
        this.order.address = address;
        return this;
    }

    addCoupon(coupon:string){
        this.order.coupon = coupon;
        return this;
    }

    addDeliveryType(type:string){
        this.order.deliveryType =  type;
        return this;
    }

    addPaymentMethod(method:string){
        this.order.paymentMethod = method;
        return this;
    }

    addInstruction(instruction:string){
        this.order.instructions = instruction;
        return this;
    }

    build(){
        return this.order;
    }
}
//Client Service

const buildOrder = new OrderBuilder("USER 101")
                    .addProducts("Iphone")
                    .addProducts("Clothes")
                    .addAddress("Gurugram")
                    .addInstruction("Packing")
                    .addDeliveryType("Express")
                    .addPaymentMethod("UPI")
                    .build();
buildOrder.showDetails();
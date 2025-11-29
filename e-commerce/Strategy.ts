//create interface Discount strategy
interface DiscountStrategy{
    applyDiscount(amount:number):number;
}

//concrete Discounts 

class FlatDiscount implements DiscountStrategy{
    private flat:number;
    constructor(flat:number){
        this.flat = flat;
    }
    applyDiscount(amount: number): number {
        return amount - this.flat;
    }
}

class PercentageDiscount implements DiscountStrategy{
    private percentage:number;
    constructor(percentage:number){
        this.percentage = percentage;
    }
    applyDiscount(amount: number): number {
        return amount - (amount*this.percentage/100);
    }
}

class BOGO implements DiscountStrategy{
    applyDiscount(amount: number): number {
        return amount/2;
    }
}

//create strategy pattern
class Checkout{
    private strategy:DiscountStrategy;

    setDiscountStrategy(strategy:DiscountStrategy){
        this.strategy = strategy;
    }

    calculate(amount: number): number {
        return this.strategy.applyDiscount(amount);
    }
}

const checkout = new Checkout();

checkout.setDiscountStrategy(new FlatDiscount(500));
console.log(checkout.calculate(10000));

checkout.setDiscountStrategy(new PercentageDiscount(10));
console.log(checkout.calculate(10000));

checkout.setDiscountStrategy(new BOGO());
console.log(checkout.calculate(10000));
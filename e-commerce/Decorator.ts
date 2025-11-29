interface PriceComponent{
    getPrice():number;
}
//Concrete Compponent Base Price
class BasePrice implements PriceComponent{
    constructor(private price:number){
        this.price = price;
    }
    getPrice(): number {
        return this.price;
    }
}

//Abtract Decorator
class PriceDecorator implements PriceComponent{
    constructor(protected component: PriceComponent){}
    getPrice(): number {
        return this.component.getPrice();
    }
}

//Packaging charge +20
class PackagingDecorator extends PriceDecorator{
    getPrice(): number {
        return super.getPrice() + 20;
    }
}

//GST charge 18%
class GSTDecorator extends PriceDecorator{
    getPrice(): number {
        return super.getPrice() * 1.18;
    }
}

//charge Delievery +100
class DelieveryDecorator extends PriceDecorator{
    getPrice(): number {
        return super.getPrice() + 100;
    }
}

//Gifting charge +50
class GiftingDecorator extends PriceDecorator{
    getPrice(): number {
        return super.getPrice() + 50;
    }
}

let price: PriceComponent = new BasePrice(500);

price = new GSTDecorator(price);//590

price = new PackagingDecorator(price);//610


price = new DelieveryDecorator(price);//710

price = new GiftingDecorator(price);//760

console.log(price.getPrice());//760
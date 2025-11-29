interface Products{
    name: string;
    price: number;
    getDetails():string;
}

class Electronics implements Products{
    constructor(public name:string, public price:number){}

    getDetails(){
        return `${this.name} | Electronics : ${this.price}`
    }
}

class Groceries implements Products{
    constructor(public name:string, public price:number){}

    getDetails(){
        return `${this.name} | Groceries : ${this.price}`
    }
}

class Clothing implements Products{
    constructor(public name:string, public price:number){}

    getDetails(){
        return `${this.name} | Clothing : ${this.price}`
    }
}

class ProductFactory{
    static createProduct(type:string, name:string, price:number){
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
    }
}

const p1 = ProductFactory.createProduct("electronics","TV", 14000);
console.log(p1.getDetails());
const p2 = ProductFactory.createProduct("clothing","T-shirts", 1400);
console.log(p2.getDetails());
const p3 = ProductFactory.createProduct("groceries","Pepper", 140);
console.log(p3.getDetails());
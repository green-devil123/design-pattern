//Service Interface
interface ProductInterface{
    getProduct(id: number):string;
}
//Real time database
class RealService implements ProductInterface{
    getProduct(id: number): string {
        console.log("Fetch Data from Db...");
        return `Prooduct details of Id - ${id}`;
    }
}

//Proxy 
class ProxyService implements ProductInterface{
    private realService:ProductInterface = new RealService();
    private cache = new Map<number, string>();

    getProduct(id: number): string {

        //check in cache
        if(this.cache.has(id)){
            console.log("Fetch Data from Cache...");
            return this.cache.get(id)!;
        }

        //fetch from db
        const product = this.realService.getProduct(id);
        //set in cache
        this.cache.set(id, product);
        // return product details
        return product;
    }
}

//Client
const proxyProduct = new ProxyService();
proxyProduct.getProduct(101);
proxyProduct.getProduct(102);
proxyProduct.getProduct(103);
proxyProduct.getProduct(101);
proxyProduct.getProduct(103);

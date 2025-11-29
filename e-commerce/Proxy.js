//Real time database
var RealService = /** @class */ (function () {
    function RealService() {
    }
    RealService.prototype.getProduct = function (id) {
        console.log("Fetch Data from Db...");
        return "Prooduct details of Id - ".concat(id);
    };
    return RealService;
}());
//Proxy 
var ProxyService = /** @class */ (function () {
    function ProxyService() {
        this.realService = new RealService();
        this.cache = new Map();
    }
    ProxyService.prototype.getProduct = function (id) {
        //check in cache
        if (this.cache.has(id)) {
            console.log("Fetch Data from Cache...");
            return this.cache.get(id);
        }
        //fetch from db
        var product = this.realService.getProduct(id);
        //set in cache
        this.cache.set(id, product);
        // return product details
        return product;
    };
    return ProxyService;
}());
//Client
var proxyProduct = new ProxyService();
proxyProduct.getProduct(101);
proxyProduct.getProduct(102);
proxyProduct.getProduct(103);
proxyProduct.getProduct(101);
proxyProduct.getProduct(103);

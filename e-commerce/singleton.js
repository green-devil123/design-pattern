var Database = /** @class */ (function () {
    function Database() {
        this.connection = "Connected to Mongodb";
    }
    Database.getInstance = function () {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    };
    return Database;
}());
var db1 = Database.getInstance();
var db2 = Database.getInstance();
console.log(db1 === db2);
console.log(db1.connection);

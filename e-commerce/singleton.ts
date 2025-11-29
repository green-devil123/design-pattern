
class Database{
    private static instance: Database;
    public connection: string;
    constructor(){
        this.connection = "Connected to Mongodb";
    }
    static getInstance(){
        if(!Database.instance){
            Database.instance = new Database();
        }
        return Database.instance;
    }
}

const db1 = Database.getInstance();
const db2 = Database.getInstance();
console.log(db1 === db2);
console.log(db1.connection);
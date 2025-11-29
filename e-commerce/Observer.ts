interface Observer{
    update(status:string):void;
}

interface Subject{
    addObserver(observer: Observer);
    removeObserver(observer: Observer);
    notifyObservers();
}

class OrderService implements Subject{
    private status: string;
    private observers: Observer[] =[];

    addObserver(observer: Observer) {
        this.observers.push(observer);
    }

    removeObserver(observer: Observer) {
        this.observers = this.observers.filter(o => o !== observer);
    }

    setStatus(newStatus:string){
        this.status = newStatus;
        this.notifyObservers();
    }
    notifyObservers() {
        for(const observer of this.observers){
            observer.update(this.status);
        }
    }
}

class EmailService implements Observer{
    update(status: string): void {
        console.log(`Email update : ${status}`)
    }
}

class SMSService implements Observer{
    update(status: string): void {
        console.log(`SMS update : ${status}`)
    }
}

class WhatsAppService implements Observer{
    update(status: string): void {
        console.log(`WhatsApp update : ${status}`)
    }
}

const order = new OrderService();

order.addObserver(new EmailService());
order.addObserver(new SMSService());
order.addObserver(new WhatsAppService());

order.setStatus("Packaging");
console.log("\n");
order.setStatus("Shipping");
console.log("\n");
order.setStatus("Out for Delievery");
console.log("\n");
order.setStatus("Delievery");

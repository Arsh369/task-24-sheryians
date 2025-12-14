//SECTION 1: OOPS Thinking with Objects
let laptop = {
    brand: "DELL",
    price: 50000,
    start: function(){
        console.log("Laptop started");
    },
    incPrice: function(){
        return (this.price = Math.floor(this.price+this.price*0.1));
    }
}

//SECTION 2: Classes and Objects (Reinforcement)
class Employee {
    constructor(name,salary){
        this.name = name;
        this._salary = salary;
    }
    showDetails(){
        console.log(this.name+" "+this.salary);
    }
    set salary(val){
        this._salary = val;
    }
    get salary(){
        return this._salary;
    }
}

let employee1 = new Employee("Arsh",120000);
let employee2 = new Employee("Harry",110000);
let employee3 = new Employee("Harvin",100000);
employee1.salary = 1300000;

//SECTION 3: Constructor and Initialization
class BankAccount{
    constructor(accountHolderName,balance){
        this.accountHolderName = accountHolderName;
        this._balance = balance;
    }
    set deposit(val){
        this._balance += val;
    }
    get deposit(){
        return this._balance;
    }
}

let user1 = new BankAccount("Arsh",5000000);
let user2 = new BankAccount("Gaggu",8000000);
user1.deposit = 900000;

//SECTION 4: Understanding this (Very Important)
let profile = {
    username: "Harvin",
    // printName: ()=>{
    //     console.log(this.username);
    // }
    printName: function(){
        console.log(this.username);
    }
}

//SECTION 5: Constructor Function and Prototype
function Vehicle(type,wheels){
    this.type = type;
    this.wheels = wheels;
    // this.describe = function(){
    //     console.log(this.type+" "+this.wheels);
    // }
}

Vehicle.prototype.describe = function(){
    console.log(this.type+" "+this.wheels);
}

let vehicale1 = new Vehicle("Bike",2);
let vehicale2 = new Vehicle("Auto",4);

//SECTION 6: call Method Practice
function showBrand(brand){
    console.log(this.brand);
}

let brand1 = {
    brand: "BMW"
}

let brand2 = {
    brand: "Buggati"
}

showBrand.call(brand1);
showBrand.call(brand2);

//SECTION 7: apply Method Practice
function introduce(city,role){
    console.log(this.name,city,role);
}
let obj = {
    name: "Arsh"
}

introduce.apply(obj,["Bathinda","SE"]);

//SECTION 8: bind Method Practice
function greet(){
    console.log(`Hello, ${this.name}`);
}

let objj = {
    name: "Arsh"
}

let newGreet = greet.bind(objj);
newGreet();

//CONSOLE WINDOW
console.log(laptop);
console.log(employee1,employee2,employee3);
console.log(user1,user2);
console.log(profile.printName());
console.log(vehicale1,vehicale2);
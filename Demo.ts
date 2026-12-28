import { expect, type Locator, type Page } from '@playwright/test';

let message: string = "Hello World";
message = "again Hello World";

let count: number = 5;

let isLoggedIn: boolean = true;

let names: string[] = ["John", "Jane", "Doe"]; 

let age :number[] = [30,21,32,13];

// if donot the data type then it will be of any type
let data: any = "Hello World";
data = 9 ;
console.log(data);
console.log(names);

//function
//number is a data type for the parameters and return type of the function
function add(a: number,b: number): number{
    return a+b;
}
console.log(add(10,11));

//object 
let user:{name: string, age:number}
user={name: "John", age: 30};
console.log(user);

class CartPage {
    page:Page;
    cartProducts: Locator;
    productsText: Locator;
    cart:Locator;
    orders: Locator;
    checkout:Locator;


    constructor(page: Page) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.checkout = page.locator("text=Checkout");

    }
}
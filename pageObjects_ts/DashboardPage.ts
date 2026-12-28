import { Locator, Page } from "@playwright/test";

export class DashboardPage {
    page:Page;
    products:Locator;
    cartButton:Locator;
    checkoutButton:Locator;
    productText:Locator;
    constructor(page:Page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.cartButton = page.locator("[routerlink*='cart']");
        this.checkoutButton = page.locator('button:text-is("Checkout")');
        this.productText = page.locator(".card-body b");
    }
    async searchProductAddToCart(productName:string) {

        const title = await this.productText.allTextContents();
        console.log(title);
        const productCount = await this.products.count();
        for (let i = 0; i < productCount; i++) {
            //nth(i) is used becuase it gives the index of the product and we can use that index to get the product name 
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }
    async goToCart() {
        await this.cartButton.click();
    }
    async checkoutProduct() {
        await this.checkoutButton.click();
    }
}
module.exports = { DashboardPage };
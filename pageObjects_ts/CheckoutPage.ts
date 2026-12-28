class CheckoutPage{
 constructor(page){
    this.page=page;
    this.cartButton=page.locator("[routerlink*='cart']");
    this.checkoutButton = page.locator('button:text-is("Checkout")');
    this.countryInput=page.locator("[placeholder*='Country']");
    this.countryDropdown=page.locator("[class*='ta-results' ]");
    this.cvvInput=page.locator("input[class='input txt']").nth(0);
    this.nameInput=page.locator("input[class='input txt']").nth(1);
    this.placeOrderButton=page.locator(".action__submit");
 }


}

module.exports = { CheckoutPage };
exports.Cart = class Cart1 {

    constructor(page) {
        this.page = page;
        //this.product = page.locator("h3:has-text('ZARA COAT 3')");
        this.itemsInCart=page.locator(".items").first();
        this.checkout = page.locator("button:has-text('Checkout')");

    }

    async verifyProductInCart(product) {
        await this.itemsInCart.waitFor();
       await this.getProductLocator(product).isVisible();
       // expect(bool).tobeTruthy();   
    
    }

     getProductLocator(product)
    {
        return  this.page.locator(`h3:has-text('${product}')`);

    }

    async goToCheckoutPage()
    {
        await this.checkout.click();

    }

}
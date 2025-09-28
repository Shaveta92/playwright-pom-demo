exports.dashboard = class productCatalogue {
    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b")
        this.cart = page.locator("[routerlink*=cart]");
    }
    async verifyProductInCatalogue(productName) {
        await this.productsText.first().waitFor();
        const titles = await this.productsText.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        console.log("count is " + count);
        for (let i = 0; i < count; i++) {

            if (await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator('button:has-text(" Add To Cart")').click();
                break;
            }
        }


    }

    async navigateToCart() {
        await this.cart.click();
    }

}
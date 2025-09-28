export class OrderConfirmationPage {
    constructor(page) {
        this.page = page;
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
        this.orders=page.locator("[routerlink*=myorders]").first();
    }

    async confirmOrderId()
    {
        const order= await this.orderId.textContent();
        console.log("order id in func is "+order);
        return order;
    }

    async goToOrderPage()
    {
        await  this.orders.click();

    }
  







}
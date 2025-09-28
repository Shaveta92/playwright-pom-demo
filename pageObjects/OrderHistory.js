export class OrderHistory {
    constructor(page) {
        this.page = page;
        this.orderData = page.locator("tbody tr");
         this.orderIdDetails=page.locator(".col-text");

    }

    async confirmOrderinHistory(order) {
        await this.orderData.last().waitFor();
        const orderRecords = await this.orderData.count();
        console.log("no of orders are " + orderRecords);

        for (let i = 0; i < orderRecords; i++) {
            console.log(await this.orderData.nth(i).locator("th").textContent());
            const rowOrderId = await this.orderData.nth(i).locator("th").textContent();
            if (order.includes(rowOrderId)) {
                console.log("order id is matched");
                await this.orderData.nth(i).locator("button").first().click();
                break;
            }
        }
    
           const ordertext=await this.orderIdDetails.textContent()
           if (order.includes(this.ordertext)) {
            console.log("order id is matched in history view page");
           }
    }





}
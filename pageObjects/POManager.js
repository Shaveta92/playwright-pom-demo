import { Login } from "./login";
import { dashboard } from "./productCatalogue";
import { Cart } from "./cart";
import {Checkout} from "./chekout";
import { OrderConfirmationPage } from "./OrderConfirmationPage";
import { OrderHistory } from "./OrderHistory";
export class POManager {
    constructor(page) {
        this.page=page;
        this.loginObj = new Login(this.page);
        this.dashboardObj = new dashboard(this.page);
        this.cartObj=new Cart(page);
        this.checkoutObj= new Checkout(page);
        this.orderObj=new OrderConfirmationPage(page);
        this.OrderHistoryObj= new OrderHistory(page);
    }
    getLoginObject() {
        return this.loginObj;
    }
    getDashboardObject() {
        return this.dashboardObj;
    }
    getCartObject()
    {
        return this.cartObj;
    }
    getCheckoutPageObject()
    {
        return this.checkoutObj;
    }
    getOrderObject()
    {
        return this.orderObj;
    }

    getOrderHistoryObj()
    {
        return this.OrderHistoryObj;
    }
}

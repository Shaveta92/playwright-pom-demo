//const { dashboard } = require("./productCatalogue");
//import {dashboard} from '../../pageObjects/productCatalogue'

exports.Login = class LoginPage {
    //await   spage.goto("https://rahulshettyacademy.com/client");

    // await page.locator("#userEmail").fill(email);
    // await page.locator("#userPassword").fill("Test@123");
    // await page.locator("[name='login']").click();
    constructor(page) {
        this.page = page;
        this.email = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.login = page.locator("[name='login']");
    }

    async gotoLoginPage() {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }
    async loginFunc(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.login.click();
        // const product=new dashboard(this.page);
        //return product;
    }

}
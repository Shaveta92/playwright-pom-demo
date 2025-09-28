import { expect, test } from '@playwright/test';
import { POManager } from '../../pageObjects/POManager'

test('End to End Flow', async ({ page }) => {
  const email = "shav11@gmail.com";
  const password = "Test@123";
  const productName = "ZARA COAT 3";
  const pomanagerObject = new POManager(page);
  const loginObj = pomanagerObject.getLoginObject();
  await loginObj.gotoLoginPage();
  await loginObj.loginFunc(email, password);
  await expect(page.locator(".card-body b")).toHaveText(["ZARA COAT 3", "ADIDAS ORIGINAL", "iphone 13 pro"]);

  const dashboardObj = pomanagerObject.getDashboardObject();
  await dashboardObj.verifyProductInCatalogue(productName);
  await dashboardObj.navigateToCart();

  const cartObj = pomanagerObject.getCartObject();
  await cartObj.verifyProductInCart(productName);
  await cartObj.goToCheckoutPage();

  const checkoutObj = pomanagerObject.getCheckoutPageObject();
  await checkoutObj.searchCountryAndSelect("ind", "India");
  await checkoutObj.placeOrder();

  const orderObj = pomanagerObject.getOrderObject();
  const order = await orderObj.confirmOrderId();
  const trimOrderId = await order.split(" ")[2];
  console.log("trimmed order is " + trimOrderId);
  orderObj.goToOrderPage();

  const orderhistoryObj=pomanagerObject.getOrderHistoryObj();
  await orderhistoryObj.confirmOrderinHistory(order);

  
});
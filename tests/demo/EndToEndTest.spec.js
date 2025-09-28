const {expect,test}=require('@playwright/test');
test('End to End Flow', async({page})=>{
  await page.goto("https://rahulshettyacademy.com/client");
  const products= page.locator(".card-body");
  const productName="ZARA COAT 3";
  const email="shav11@gmail.com";
await page.locator("#userEmail").fill(email);
await page.locator("#userPassword").fill("Test@123");
await page.locator("[name='login']").click();
await page.locator(".card-body b").first().waitFor();
const titles=await page.locator(".card-body b").allTextContents();
await expect(page.locator(".card-body b")).toHaveText(["ZARA COAT 3","ADIDAS ORIGINAL","iphone 13 pro"]);
console.log(titles);
const count=await products.count();
console.log("count is "+ count);
for (let i=0; i< count;i++)
{
  if(await products.nth(i).locator("b").textContent() === productName)
    {
       //await  products.nth(i).locator("button").nth(1).click();
       // await  products.nth(i).locator("text= Add To Cart").click();
       // await  products.nth(i).locator("text=Add").click();
        //await  products.nth(i).locator('button:has-text("Add")').click();
                await  products.nth(i).locator('button:has-text(" Add To Cart")').click();

       break;
    }
}
//await page.locator("[routerlink*=cart]").click();
await page.locator("[routerlink*='cart']").click();
//await page.locator(".items").first().waitFor();
/*const itemsInCart=page.locator(".items");
const noOfItems=await page.locator(".items").count();
console.log("No fo items in cart are "+ noOfItems);

for(let i=0; i< noOfItems; i++)
{
  console.log(await itemsInCart.nth(i).locator("h3").textContent());
if(await itemsInCart.nth(i).locator("h3").textContent() === productName)
{
  console.log("item is present in cart");
  break;
}

}*/
// await page.locator(".items").first().waitFor();
//const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//console.log(bool);
//expect(bool).toBeTruthy();
await expect(page.locator("h3:has-text('ZARA COAT 3')")).toBeVisible();
//await page.locator("button:has-text('Checkout')").click();
await page.locator("ul li[class='totalRow'] button").click();
await page.locator(".form__cc div:nth-of-type(2) div:nth-of-type(2) input").fill("324");
await page.locator(".form__cc div:nth-of-type(3) div:nth-of-type(1) input").fill("Shaveta");
await page.locator(".form__cc div:nth-of-type(4) div:nth-of-type(1) input").fill("rahulshettyacademy");
await page.locator("[type=submit]").click();
const coupon=page.locator('p:has-text("* Coupon Applied")');
await expect(coupon).toBeVisible();

await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay :150});
const dropdown=page.locator(".ta-results");
await dropdown.waitFor();
const options=dropdown.locator("button");
const dropdowncount= await options.count();
for(let i=0; i<dropdowncount;i++)
{
if(await options.nth(i).textContent()=== " India")
{

  await options.nth(i).click();
  break;
}

}

const emailVerify= page.locator(".user__name [type='text']");
//console.log(await emailVerify.nth(0).textContent());
await expect(emailVerify.nth(0)).toHaveText(email);

await page.locator(".action__submit").click();
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log("order is "+orderId);
//const trimOrderId=orderId.split(" ")[2];
await page.locator("[routerlink*=myorders]").first().click();
const orderData= page.locator("tbody tr");
await orderData.last().waitFor();
const orderRecords=await orderData.count();
console.log("no of orders are "+orderRecords);
for(let i=0;i<orderRecords;i++)
{
  console.log(await orderData.nth(i).locator("th").textContent());
 const rowOrderId=await orderData.nth(i).locator("th").textContent();
  if(orderId.includes(rowOrderId))
  {
    console.log("order id is matched");
    await orderData.nth(i).locator("button").first().click();
    break;
  }
}
const orderIdDetails=await page.locator(".col-text").textContent();
expect(orderId.includes(orderIdDetails)).toBeTruthy();

await page.pause();
});
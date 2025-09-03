const {test, expect}=require('@playwright/test')
test('Client App',async({page})=>{
    const eMail=('input#userEmail')
    const email=('stephenjerome22@gmail.com')
    const passWord=('input#userPassword')
    const signIn=('#login')
    const productName ='ZARA COAT 3'
    const products=page.locator('.card-body');
   await page.goto('https://rahulshettyacademy.com/client')
   await page.locator(eMail).fill(email)
   await page.locator(passWord).fill('Raja@1922');
   await page.locator(signIn).click()
   await page.waitForLoadState('networkidle')
   const titles= await page.locator('.card-body b').allTextContents();
   console.log(titles)
   //Selecting Zara Coat 3 and adding into cart
   const count=await products.count();
   for (let i=0;i<count;i++)
   {
           if( await products.nth(i).locator("b").textContent()=== productName)
            {
            // add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
            }
   }
await page.locator(".btn.btn-custom[routerlink='/dashboard/cart']").click();
await page.locator("div li").first().waitFor();
const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect (bool).toBeTruthy();
//Check out
await page.locator("button.btn.btn-primary").nth(2).click()
//
const pm=await page.locator("text=Payment Method").isVisible()
expect (pm).toBeTruthy();
await page.locator("input.input.txt").nth(1).fill("1234")
await page.locator("input.input.txt").nth(2).fill("rahulshetty");
await page.locator("input.input.txt").nth(3).fill("rahulshettyacademy");
await page.locator("button.btn.btn-primary.mt-1").click();

//Shipping information
  await page.locator("[placeholder*='Country']").click();
  await page.locator("[placeholder*='Country']").pressSequentially('ind');
  const dropDown = page.locator(".ta-results");
  await dropDown.waitFor();
  const optionsCount = await dropDown.locator("button").count();
  for (let i = 0; i < optionsCount; ++i) {
    const text = await dropDown.locator("button").nth(i).textContent();
    if (text === " India") {
      dropDown.locator("button").nth(i).click();
      break;
    }
  }
// Validation of E-mail id:
 await expect(page.locator("label[type='text']")).toHaveText(email); 
 await page.locator(".btnn.action__submit.ng-star-inserted").click()
  //Thank you page
await expect(page.locator(".hero-primary")).toHaveText("Thankyou for the order.")
const order=await page.locator("label[class='ng-star-inserted']").textContent()
const orderID=order.split(" ")[2].trim();
console.log(orderID)
// Your order page
await page.locator("button[routerlink*='myorders']").click()
//await page.locator("tbody tr").waitFor()
const rows= page.locator("tbody tr")
for(let i=0;i<await rows.count();i++){
      const roworderID=(await rows.nth(i).locator("th").textContent()).trim();
      if(roworderID ===orderID){
        await rows.nth(i).locator("button.btn.btn-primary").first().click();
        break;
      }
}
 const conformationOrder = await page.locator(".col-text.-main").textContent();
 expect(orderID.includes(conformationOrder)).toBeTruthy();
 //await page.pause()
 });
 
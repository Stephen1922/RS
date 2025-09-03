const {test, expect}=require('@playwright/test')
test('Client App',async({page})=>{
    const eMail=('input#userEmail')
    const email=('stephenjerome22@gmail.com')
    const passWord=('input#userPassword')
    const signIn=('#login')
    const productName ='ZARA COAT 3'
    const products=page.locator('.card-body');
   await page.goto('https://rahulshettyacademy.com/client')
   await page.getByPlaceholder("email@example.com").fill(email)
   await page.getByPlaceholder("enter your passsword").fill('Raja@1922');
   await page.getByRole('button',{name:'Login'}).click()
   await page.waitForLoadState('networkidle')
   const titles= await page.locator('.card-body b').first().waitFor();
   //Selecting Zara Coat 3 and adding into cart
await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole('button',{name:"Add to Cart"}).click()
await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click()
await page.locator("div li").first().waitFor();
await expect(page.getByText('ZARA COAT 3')).toBeVisible();
//Check out
await page.getByRole("button",{name:"Checkout"}).click();
const pm=await page.locator("text=Payment Method").isVisible()
expect (pm).toBeTruthy();
await page.locator("input.input.txt").nth(1).fill("1234")
await page.locator("input.input.txt").nth(2).fill("rahulshetty");
await page.locator("input.input.txt").nth(3).fill("rahulshettyacademy");
await page.locator("button.btn.btn-primary.mt-1").click();
// Shipping information
  await page.getByPlaceholder("Select Country").pressSequentially('ind');
 // await page.waitForSelector(".ta-results"); 
  await page.getByRole("button",{name:"India"}).first().click();
 await page.getByText("PLACE ORDER").click()
  //Thank you page
await expect(page.getByText("Thankyou for the order.")).toBeVisible();
});
 
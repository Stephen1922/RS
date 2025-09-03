const {test, expect,request} = require('@playwright/test');
const loginPayLoad={userEmail: "stephenjerome22@gmail.com", userPassword: "Raja@1922"}
const orderPayLoad={orders: [{country: "Cuba", productOrderedId: "67a8dde5c0d3e6622a297cc8"}]}
let token;
let orderID;
test.beforeAll( async()=>{
    //Login API
  const apiContext = await request.newContext();
  const loginResponce=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
  {
  data:loginPayLoad
  });//200,201
        expect(loginResponce.ok()).toBeTruthy();
        const loginResponceJson = await loginResponce.json();
        token=loginResponceJson.token;
        console.log("Auth Token: ",token)
// Place order
const orderResponce=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
data: orderPayLoad,
headers: {
    'Authorization': token,
    'Content-Type': 'application/json'
}
});
const orderResponseJson=await orderResponce.json();
console.log(orderResponseJson)
orderID=await orderResponseJson.orders[0]
}); 

test('Client App',async({page})=>{
    await page.addInitScript(value => {
            window.localStorage.setItem('token',value);
    }, token)
    await page.goto("https://rahulshettyacademy.com/client")
await page.locator("button[routerlink*='myorders']").click();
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
 await page.pause()
 expect(orderID.includes(conformationOrder)).toBeTruthy();
 //await page.pause()

 })
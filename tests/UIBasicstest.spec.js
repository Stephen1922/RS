const {test, expect, selectors}=require('@playwright/test');
const { CLIENT_RENEG_LIMIT } = require('tls');

test('Browser Context First playwright test',async({browser})=>{

const context= await browser.newContext();
const page=await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title())

const userName = page.locator('input#username'); 
const signIN = page.locator('input#signInBtn');
const cardTitles=page.locator(".card-body a");

//Filling wrong details
await userName.fill("rahulshetty");
await page.locator('input#password').fill("learning");
await signIN.click();

//Getting printed alert data. 
console.log(await page.locator("[style*='display: block;']").textContent());
await expect(page.locator("[style*='display: block;']")).toContainText('Incorrect');

//Wipping wrong userName
await userName.fill("")

//Enter Correct UserName
await userName.fill("rahulshettyacademy");
await signIN.click();
console.log(await cardTitles.first().textContent());
console.log(await cardTitles.nth(1).textContent());
const allTitles=await cardTitles.allTextContents()
console.log(allTitles);
//Login success and navigate to home page
});

test('Page Context playwright test',async({page})=>{
await page.goto("https://google.com/");
console.log(await page.title())
await expect(page).toHaveTitle("Google");
});

test('UI Controls',async({browser})=>{
const context = await browser.newContext();
const page= await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
const userName = page.locator('input#username'); 
const signIN = page.locator('input#signInBtn');
const blinkingText=page.locator(".blinkingText[href='https://rahulshettyacademy.com/documents-request']");
//Drop Down
const dropDown = page.locator('select.form-control');
await dropDown.selectOption('consult');
//Radio Button
await page.locator(".customradio").last().click();
await page.locator("//button[@id='okayBtn']").click();
//assertion
console.log(await page.locator(".customradio").last().isChecked());
await expect(page.locator(".customradio").last()).toBeChecked();
//Checkbox
await page.locator("input#terms").check();
await page.locator("input#terms").uncheck();
expect(await page.locator("input#terms").isChecked()).toBeFalsy();
await expect(blinkingText).toHaveAttribute('class','blinkingText')
})


test('Child windows handeling',async({browser})=>{
    const context = await browser.newContext();
    const page= await context.newPage();
    const userName = page.locator('input#username'); 
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const blinkingText=page.locator(".blinkingText[href='https://rahulshettyacademy.com/documents-request']");

    const [newPage]=await Promise.all(
[
    context.waitForEvent('page'),
    blinkingText.click(),
])
const text = await newPage.locator(".im-para.red").textContent();
const arrayText=text.split("@");
const domain=arrayText[1].split(" ")[0]
console.log(domain);
await page.locator("input#username").fill(domain);
await page.pause();
console.log(await page.locator("input#username").textContent());
}) 
const { test, expect } = require('@playwright/test')

test('Positive scenario', async ({ page }) => {

    await page.goto('https://example.com/login');

    await loginAndVerifyBanner(
        page, 'user1', 'pass123', true
    );
});

async function loginbanner(page,username,password,shouldBeVisible){
    await page.locator("username").fill();
    await page.locator("password").fill();
    await page.locator('#login').click();

    const banner=await page.locator("");
    if(shouldBeVisible){
       await expect(banner).toBeVisible();
    }
    else{
        await  expect(banner).not.toBeVisible();
    }

    async function addItemToCart(page,ItemId){
        await page.locator("search").click();
        await page.locator("search").fill(ItemId);
        await page.locator("addtoCart").click();
    }
    test('add item to cart',async({page})=>{
    await page.goto("url");
    await addItemToCart(page,"12345");

    })
     test('add item to cart',async({page})=>{
    await page.goto("url");
    await addItemToCart(page,"12345");
    
    })

}
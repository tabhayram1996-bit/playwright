const { test, expect } = require('@playwright/test')

test('laptop',async ({ page }) => {
let i=2;
    await page.goto('https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_7hz2t19t5c_e&adgrpid=155259815513&hvpone=&hvptwo=&hvadid=831286012769&hvpos=&hvnetw=g&hvrand=11352289991980278989&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9198210&hvtargid=kwd-10573980&hvcampaign=20577402623&hydadcr=14453_2486916&mcid=4c22dcdee2bf3a71b0b832c5c4ba9c17&hvocijid=11352289991980278989--&hvexpln=nav&gad_source=1');
await page.locator("//*[@id='twotabsearchtextbox']").click();
await page.locator("//*[@id='twotabsearchtextbox']").fill("Laptop");
await page.locator("//*[@id='nav-search-submit-button']").click();
await page.locator("//*[@class='a-link-normal s-line-clamp-3 s-link-style a-text-normal']//h2//span").nth(1).waitFor();
const items=await page.locator("//*[@class='a-link-normal s-line-clamp-3 s-link-style a-text-normal']//h2//span").allTextContents();
console.log("Page 1 Items -",items);
const value=await page.locator("//*[@class='s-pagination-item s-pagination-next s-pagination-button s-pagination-button-accessibility s-pagination-separator']").isEnabled();
if(value){
    await page.locator("//*[@class='s-pagination-item s-pagination-next s-pagination-button s-pagination-button-accessibility s-pagination-separator']").click();
    await page.locator("//*[@class='a-link-normal s-line-clamp-3 s-link-style a-text-normal']//h2//span").nth(1).waitFor();
    const item2=await page.locator("//*[@class='a-link-normal s-line-clamp-3 s-link-style a-text-normal']//h2//span").allTextContents();
i++;
console.log("Page"+i+" Items -",item2);
}
});


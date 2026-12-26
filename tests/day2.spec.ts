import { test, chromium } from "@playwright/test";
// call back Function -- function passed as a argumnet to another function
test("TC01:To Open the brower", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  //   CSS-id, class, attribute name and value

  await page.locator("#name").fill("Priya");
  await page.locator("#email").fill("priya@gmail");

  await page.locator(".form-control").nth(2).fill("9876543210");

  await page.locator("textarea.form-control").fill("Anna Nagar");

  await page.locator("#female").check(); //radio
  await page.locator('[value="monday"]').check(); //checkbox

  await page.locator('[value="wednesday"]').check();
  

  await page.locator('[value="wednesday"]').uncheck();

  // xpath-
  // Absolute Xpath--Starts from the root of html tag. it written using /. it is very Long and detailed
  // Relative xpath- Starts from anywhere in the DOM/middle of DOM .it written using // it is short and flexible

  await page.locator('//input[@id="saturday"]').check();
  await page.waitForTimeout(3000);
});

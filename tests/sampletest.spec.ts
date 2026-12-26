import {
  test,
  chromium,
  Browser,
  BrowserContext,
  Page,
  firefox,
} from "@playwright/test";

test("Test case Name", async () => {
  const browser: Browser = await firefox.launch(); //browserr

  const context: BrowserContext = await browser.newContext(); //context

  const page: Page = await context.newPage(); //page
});

// page, context, browser,request

test("Open facebook", async ({ page }) => {
  await page.goto("https://www.facebook.com/");
});

// Locators

test("Locators in playwright redif mail", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  //  CSS
  // 1.using ID attribute, "#idattribute'svalue"
  await page.locator("#name").fill("priya");

  await page.locator("#email").fill("priya@gmail.com");

  // 2.using class attribute. ".class attributes value"

  await page.locator(".form-control").nth(3).fill("ANNA NAGAR");
  // .last()/.first()

  // 3.Using attribute name and value

  await page.locator('[placeholder="Enter Phone"]').fill("9874563210");

  await page.locator('[value="male"]').check(); //radio button and check box

  await page.locator('[value="monday"]').check();
  await page.waitForTimeout(2000);
  await page.locator('[value="monday"]').uncheck();

  await page.waitForTimeout(3000);
  //  xpath
  //  inbuild methods
});

test("redif mail", async ({ page }) => {
  await page.goto(
    "https://register.rediff.com/register/register.php?FormName=user_details",
  );

  // await page.locator('[placeholder="Enter your full name"]').fill("Priya");
  // await page.locator('[placeholder="Enter password"]').fill("1678&*(pojh");
  // await page.locator("#newpasswd1").fill("1678&*(pojh");
  // await page.locator('[value="m"]').check();
  // basic xpath
  await page
    .locator('//input[@placeholder="Enter recovery email"]')
    .fill("priya@gmail.com");

  await page.waitForTimeout(3000);
});

// Xpath--> Absolute xpath relative xpath

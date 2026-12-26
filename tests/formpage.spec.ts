import { test } from "@playwright/test";

test("QA Automation form validation @smoke", async ({ page }) => {
  await page.goto("https://qaautomationlabs.com/testing/form.php");

  await page.locator('//input[@id="firstname"]').fill("Priya");

  const middlename = await page
    .locator('//label[text()="Middle Name:"]')
    .isVisible();
  console.log(middlename);

  const middlenameHidden = await page
    .locator('//label[text()="Middle Name:"]')
    .isHidden();
  console.log(middlenameHidden);

  await page.locator("#middlename").fill("M");

  await page.locator('//input[contains(@placeholder,"last name")]').fill("T");

  await page.locator('[type="email"]').fill("priya@gmail.com");

  await page.locator('[type="password"]').fill("pr@1234567");

  await page.locator("#address").type("ANNA NAGAR");
  await page.waitForTimeout(3000);
  await page.locator("#address").type(",Chennai", { delay: 400 });

  await page.locator("#city").pressSequentially("CHENNAI", { delay: 300 });

  await page.fill('[data-testid="form-states"]', "TAMIL NADU");

  await page.fill('[name="pincode"]', "600106");
  await page.waitForTimeout(3000);

  await page.fill('[name="pincode"]', "123456");

  await page.click('[type="submit"]');
  await page.waitForTimeout(3000);

  //   await page.goto("https://selectorshub.com/xpath-practice-page/");

  //   await page.click('//input[contains(@id,"shub")]');
  //   await page.fill('//input[contains(@id,"shub")]', "PRIYA");
});



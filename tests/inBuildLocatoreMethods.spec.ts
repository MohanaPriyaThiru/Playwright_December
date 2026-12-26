import { test } from "@playwright/test";

// userfacing locator
// getByRole()
// getByPlaceholder()
// getByLabel()
// getByText()
// getByTitle()
// getBtAltText()
// getByTestId();
// getByRef()----> we will not be using this. its used by AI Agents

test("Userfacing Locators", async ({ page }) => {
  //  getByPlaceholder()

  await page.goto("https://testautomationpractice.blogspot.com/");
  //   await page.getByPlaceholder("Enter Name", { exact: true }).fill("Priya");
  await page.getByPlaceholder("enter eMail").fill("priya@gmail.com");
  await page.getByPlaceholder("Enter Phone").fill("9876543210");

  //   getByLabel() label-- visible text

  // Fist Condition
  //   <label for = "value"> visibleText </label>
  //  <input id = "value">
  await page.getByLabel("Address:").fill("Anna Nagar");

  await page.getByRole("link", { name: "PlaywrightPractice" }).click();

  //   Second condition

  // <label>
  // <input>
  //  visible text
  // </label>

  await page.getByLabel("Password:").fill("pry4567890");

  //   Third condition
  //   <label id = "value"> visibleText </label>
  //  <input aria-labelledby = "value">

  await page.getByLabel("Your Age:").fill("30");

  //   Fourth condition

  await page.goto("https://www.google.com/");
  await page.getByLabel("Search", { exact: true }).fill("Playwright");
  await page.waitForTimeout(3000);
  await page.waitForTimeout(2000);
});

test("GetByTitle @smoke", async ({ page }) => {
  await page.goto(
    "https://testautomationpractice.blogspot.com/p/playwrightpractice.html",
  );

  const text = await page.getByTitle("HyperText Markup Language").innerText();
  console.log(text);

  await page.getByTitle("Click to save your changes").click();
  await page.waitForTimeout(3000);
});

test("getByText", async ({ page }) => {
  // await page.goto("https://testautomationpractice.blogspot.com/");
  // const text = await page
  //   .getByText("Automation Testing Practice")
  //   .textContent();
  // console.log(text);

  // await page.getByText("START").click();
  // const seen = await page.getByText("Address:").isVisible();
  // console.log(seen);
  // await page.goto(
  //   "https://testautomationpractice.blogspot.com/p/playwrightpractice.html",
  // );
  // const logo = await page.getByAltText("logo image").isVisible();
  // console.log(logo);
  // await page.getByTestId("edit-profile-btn").scrollIntoViewIfNeeded();
  // await page.getByTestId("edit-profile-btn").click();

  await page.goto("https://www.saucedemo.com/");

  await page.getByTestId("username").fill("priya");
  await page.waitForTimeout(3000);
});

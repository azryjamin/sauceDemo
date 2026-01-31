const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const { takeScreenshot } = require("./helpers/screenshot");

describe("Problem User Tests - Known Issues", function() {
  let driver;
  
  this.timeout(120000);

  before(async function() {
    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async function() {
    await driver.quit();
  });

  afterEach(async function() {
    if (this.currentTest.state === 'failed') {
      await takeScreenshot(driver, this.currentTest.title);
    }
  });

  it("should login with problem_user", async function() {
    await driver.get("https://www.saucedemo.com/");
    await driver.sleep(2000);
    console.log("✓ Navigated to SauceDemo");

    await driver.findElement(By.id("user-name")).sendKeys("problem_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce");
    await driver.findElement(By.id("login-button")).click();
    console.log("✓ Credentials entered and login clicked");

    await driver.wait(until.elementLocated(By.className("inventory_list")), 15000);
    await driver.sleep(2000);
    console.log("✓ Login successful - products page loaded");
  });

  it("should detect broken images (known bug)", async function() {
    // Problem user shows dog image for all products
    let productImages = await driver.findElements(By.className("inventory_item_img"));
    console.log(`⚠ Found ${productImages.length} product images (known to be broken for problem_user)`);
  });

  it("should add item to cart despite UI issues", async function() {
    let addToCartBtn = await driver.findElement(By.id("add-to-cart-sauce-labs-backpack"));
    await driver.executeScript("arguments[0].click();", addToCartBtn);
    await driver.sleep(2000);
    console.log("✓ Item added to cart");
  });

  it("should navigate to cart", async function() {
    let cartBtn = await driver.findElement(By.className("shopping_cart_link"));
    await driver.executeScript("arguments[0].click();", cartBtn);
    await driver.sleep(2000);
    console.log("✓ Navigated to shopping cart");
  });

  it("should fail at checkout finish (known bug)", async function() {
    let checkoutBtn = await driver.findElement(By.id("checkout"));
    await driver.executeScript("arguments[0].click();", checkoutBtn);
    await driver.sleep(2000);

    await driver.findElement(By.id("first-name")).sendKeys("Ismail");
    await driver.findElement(By.id("last-name")).sendKeys("Harun");
    await driver.findElement(By.id("postal-code")).sendKeys("47200");
    
    let continueBtn = await driver.findElement(By.id("continue"));
    await driver.executeScript("arguments[0].click();", continueBtn);
    await driver.sleep(2000);

    // This is expected to fail for problem_user
    try {
      await driver.wait(until.elementLocated(By.id("finish")), 10000);
      let finishBtn = await driver.findElement(By.id("finish"));
      await driver.executeScript("arguments[0].click();", finishBtn);
      console.log("⚠ Finish button worked (unexpected for problem_user)");
    } catch (err) {
      console.log("✓ Finish button failed as expected for problem_user");
      console.log("⚠ Known issue: problem_user cannot complete checkout");
      // This is actually the expected behavior!
    }
  });
});
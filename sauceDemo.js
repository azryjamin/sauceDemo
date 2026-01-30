const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

async function loginTest() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    // Open the SauceDemo website
    await driver.get("https://www.saucedemo.com/");
    await driver.sleep(2000);//Extra loading time
    console.log("✓ Navigated to SauceDemo");

    // Login
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce");
    await driver.findElement(By.id("login-button")).click();
    console.log("✓ Credentials entered and login clicked");

    // Verify login success
    await driver.wait(until.elementLocated(By.className("inventory_list")), 10000);
    await driver.sleep(2000);
    console.log("✓ Login successful - products page loaded");

    // Use JavaScript click for the menu button (more reliable)
    await driver.sleep(2000);
    let menuBtn = await driver.findElement(By.id("react-burger-menu-btn"));
    await driver.executeScript("arguments[0].click();", menuBtn);
    console.log("✓ Menu opened");

    // Wait for menu animation and click About with JS
    await driver.sleep(1000);
    let aboutBtn = await driver.findElement(By.id("about_sidebar_link"));
    await driver.executeScript("arguments[0].click();", aboutBtn);
    console.log("✓ About link clicked");

    // Wait for Sauce Labs page
    await driver.sleep(2000);
    await driver.wait(until.urlContains("saucelabs.com"), 10000);
    const currentUrl = await driver.getCurrentUrl();
    console.log(`✓ Navigated to: ${currentUrl}`);

    // Add to cart
    await driver.sleep(2000);
    await driver.get("https://www.saucedemo.com/inventory.html");
    let addToCartBtn = await driver.findElement(By.id("add-to-cart-sauce-labs-backpack"));
    await driver.executeScript("arguments[0].click();", addToCartBtn);
    console.log("✓ Item added to cart");

    // Shopping cart
    await driver.sleep(2000);
    let cartBtn = await driver.findElement(By.className("shopping_cart_link"));
    await driver.executeScript("arguments[0].click();", cartBtn);
    console.log("✓ Navigated to shopping cart");   

    // Checkout
    await driver.sleep(2000);
    let checkoutBtn = await driver.findElement(By.id("checkout"));
    await driver.executeScript("arguments[0].click();", checkoutBtn);
    console.log("✓ Checkout initiated");   

    // Filled up checkout information details
    await driver.sleep(2000);
    await driver.findElement(By.id("first-name")).sendKeys("Azri");
    await driver.findElement(By.id("last-name")).sendKeys("Jamin");
    await driver.findElement(By.id("postal-code")).sendKeys("43800");
    console.log("✓ Checkout information filled");

    // Continue
    await driver.sleep(2000);
    let continueBtn = await driver.findElement(By.id("continue"));
    await driver.executeScript("arguments[0].click();", continueBtn);
    console.log("✓ Continued to overview page");

    // Finish checkout
    await driver.sleep(2000);
    let finishBtn = await driver.findElement(By.id("finish"));
    await driver.executeScript("arguments[0].click();", finishBtn);
    console.log("✓ Checkout finished");

    // Verify order completion
    await driver.sleep(2000);
    await driver.wait(until.elementLocated(By.className("complete-header")), 10000);
    let successMsg = await driver.findElement(By.className("complete-header")).getText();
    if (successMsg === "Thank you for your order!") {
      console.log("✓ Order completion message verified");
      console.log("✓ Order completed successfully");
    } else {
      console.log(`⚠ Unexpected message: ${successMsg}`);
    }

  } catch (err) {
    console.error("Test Failed:", err.message);
    console.error(err);
  } finally {
    await driver.quit();
    console.log("✓ Browser closed");
  }
}

loginTest();
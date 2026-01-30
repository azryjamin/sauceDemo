const fs = require('fs-extra');
const path = require('path');

async function takeScreenshot(driver, testName) {
  try {
    const screenshotDir = path.join(__dirname, '../../Reports/screenshots');
    await fs.ensureDir(screenshotDir);
    
    const timestamp = new Date().toISOString().replace(/:/g, '-');
    const filename = `${testName}-${timestamp}.png`;
    const filepath = path.join(screenshotDir, filename);
    
    const screenshot = await driver.takeScreenshot();
    await fs.writeFile(filepath, screenshot, 'base64');
    
    console.log(`📸 Screenshot saved: ${filename}`);
    return filepath;
  } catch (err) {
    console.error('Failed to take screenshot:', err);
  }
}

module.exports = { takeScreenshot };
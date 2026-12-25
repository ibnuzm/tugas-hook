const { Builder, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const options = new chrome.Options();
options.addArguments("--headless");

describe("Open Google", function () {

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();
    });

    it("Should success login to Saucedemo", async function () {
        const response = await fetch("https://belajar-bareng.onrender.com/");
        await driver.get("https://belajar-bareng.onrender.com/");

        const username = await driver.findElement({ id: "username" });
        const password = await driver.findElement({ id: "password" });
        const loginbutton = await driver.findElement({ id: "sign-in-submit" });

        await username.sendKeys("belajarbareng");
        await password.sendKeys("belajarbareng");
        await loginbutton.click();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it("test case pertama", async () => {
        await driver.get("https://belajar-bareng.onrender.com/");
    });

    it.skip("test case kedua", async () => {
        await driver.get("https://www.google.com/");
    });
    
    it("test case ketiga", async () => {
        await driver.get("https://www.gitlab.com/");
    });

  it("should not login with locked out user", async function () {
    await driver.get("https://belajar-bareng.onrender.com/");
    
    await driver.findElement({ id: "username" })
        .sendKeys("locked_out_user");

    await driver.findElement({ id: "password" })
        .sendKeys("secret_sauce");

    await driver.findElement({ id: "sign-in-submit" })
        .click();
    });
});
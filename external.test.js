const { By, Builder, Browser, until } = require("selenium-webdriver");
const assert = require("assert");
const chalk = require("chalk");

function divider() {
  console.log("🛸⠂⠄⠄⠂⠁⠁⠂⠄⠄⠂⠁⠁⠂⠄⠄⠂⠂⠄⠄⠂⠄⠂👽🖖");
}

function spacer() {
  console.log("");
}

(async function myTests() {
  let driver;

  try {
    spacer();
    console.log(
      chalk.bold.magentaBright("⚠️ 📢 Starting Selenium tests... ⚠️")
    );
    spacer();
    driver = await new Builder().forBrowser(Browser.CHROME).build();

    // TEST #1: open and verify homepage title
    await driver.get("http://localhost:3000");
    let title = await driver.getTitle();
    assert.equal("Home", title);
    console.log(chalk.bold.green("TEST #1: Pass ✅✅✅"));
    console.log("📌 Homepage opened and title 'Home' verified!");
    spacer();

    // TEST #2: open and verify contact us title
    await driver.get("http://localhost:3000/contact");
    title = await driver.getTitle();
    assert.equal("Contact Us", title);
    console.log(chalk.bold.green("TEST #2: Pass ✅✅✅"));
    console.log("📌 Contact Us page opened and title 'Contact Us' verified!");
    spacer();

    // TEST #3: wait for email submit, verify "More info..." message, verify email address was entered
    const email = "test@example.com";
    await driver.get("http://localhost:3000/contact");

    const textBox = await driver.findElement(By.id("formInput"));
    const submitButton = await driver.findElement(By.id("formSubmit"));

    await textBox.sendKeys(email);
    await submitButton.click();

    const message = await driver.wait(
      until.elementLocated(By.id("formMessage")),
      5000
    );
    const value = await message.getText();
    assert.equal(`More info coming to ${email}`, value);
    console.log(chalk.bold.green("TEST #3: Pass ✅✅✅"));
    console.log(
      "📌 Email address submitted successfully and signup message prints address entered!"
    );
    spacer();
    divider();
    spacer();
  } catch (err) {
    console.error(chalk.bold.red("❌🙅🏼‍♀️ TEST RUN FAILED: "));
    console.error(err?.stack || err);
    process.exitCode = 1;
  } finally {
    if (driver) await driver.quit();
  }
})();

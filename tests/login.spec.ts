import { test, expect } from "../fixtures/fixtures";
import { loginData } from "../test-data/login.data";
import { LoginPage } from "../pages/login.page";
import { InventoryPage } from "../pages/inventory.page";

test.describe("Login to saucedemo", () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  const errorLoginPassword =
    "Epic sadface: Username and password do not match any user in this service";
  const errorEmptyUsername = "Epic sadface: Username is required";
  const errorEmptyPassword = "Epic sadface: Password is required";

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("Login with correct data", async ({ page, loginPage }) => {
    // Act
    await loginPage.login(loginData.login.username, loginData.login.password);
    // Assert
    await expect(page).toHaveURL(InventoryPage.path);
  });

  test("Login with incorrect password", async ({ loginPage }) => {
    // Arrange
    const incorrectPassword = "as443f";
    // Act
    await loginPage.login(loginData.login.username, incorrectPassword);
    //Assert
    await expect(loginPage.errorMessage).toHaveText(errorLoginPassword);
  });

  test("Login with incorrect username", async ({ loginPage }) => {
    // Arrange
    const incorrectUsername = "g3td";
    // Act
    await loginPage.login(incorrectUsername, loginData.login.password);
    //Assert
    await expect(loginPage.errorMessage).toHaveText(errorLoginPassword);
  });

  test("Login with empty username and password", async ({ loginPage }) => {
    // Act
    await loginPage.login("", "");
    //Assert
    await expect(loginPage.errorMessage).toHaveText(errorEmptyUsername);
  });

  test("Login without password", async ({ loginPage }) => {
    // Arrange

    // Act
    await loginPage.login(loginData.login.username, "");
    //Assert
    await expect(loginPage.errorMessage).toHaveText(errorEmptyPassword);
  });

  test("Login without username", async ({ loginPage }) => {
    // Arrange

    // Act
    await loginPage.login("", loginData.login.password);
    //Assert
    await expect(loginPage.errorMessage).toHaveText(errorEmptyUsername);
  });

  test("Login locked out user", async ({ loginPage }) => {
    // Arrange
    const errorLockedUser =
      "Epic sadface: Sorry, this user has been locked out.";
    // Act
    await loginPage.login(loginData.lockedUser, loginData.login.password);
    //Assert
    await expect(loginPage.errorMessage).toHaveText(errorLockedUser);
  });

  test("Close error message", async ({ loginPage }) => {
    // Arrange
    await loginPage.login("", "");
    // Act
    await loginPage.errorMessageClose.click();
    //Assert
    await expect(loginPage.errorMessage).toBeHidden();
  });

  test("Logout", async ({ page, loginPage, inventoryPage }) => {
    // Arrange
    await loginPage.login(loginData.login.username, loginData.login.password);
    // Act
    await inventoryPage.sideMenu.logout();
    //Assert
    await expect(page).toHaveURL("/");
  });
});

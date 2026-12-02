import { test, expect } from "@playwright/test";
import { loginData } from "../test-data/login.data";
import { LoginPage } from "../pages/login.page";
import { InventoryPage } from "../pages/inventory.page";

test.describe("Login to saucedemo", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto("/");
  });

  test("Login with correct data", async ({ page }) => {
    // Arrange
    const empty = "";

    // Act
    await loginPage.login(loginData.login.username, loginData.login.password);
    // Assert
    await expect(page).toHaveURL(InventoryPage.path);
  });
});

import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { InventoryPage } from "../pages/inventory.page";

test("Access inventory page without login", async ({ page }) => {
  // Arrange
  const loginPage = new LoginPage(page);
  // Act
  await page.goto(InventoryPage.path);
  //Assert
  await expect(page).toHaveURL("/");
  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  );
});

import { test, expect } from "../fixtures/fixtures";
import { InventoryPage } from "../pages/inventory.page";

test("Access inventory page without login", async ({ page, loginPage }) => {
  // Act
  const errorMessage =
    "Epic sadface: You can only access '/inventory.html' when you are logged in.";
  await page.goto(InventoryPage.path);
  //Assert
  await expect(page).toHaveURL("/");
  await expect(loginPage.errorMessage).toHaveText(errorMessage);
});

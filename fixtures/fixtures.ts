import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { InventoryPage } from "../pages/inventory.page";
import { loginData } from "../test-data/login.data";

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  loggedInInventoryPage: InventoryPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  loggedInInventoryPage: async ({ page, loginPage, inventoryPage }, use) => {
    await page.goto("/");
    await loginPage.login(loginData.login.username, loginData.login.password);
    await expect(page).toHaveURL(InventoryPage.path);
    await use(inventoryPage);
  },
});

export { expect };

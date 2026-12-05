import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { InventoryPage } from "../pages/inventory.page";
import { ProductDetailsPage } from "../pages/product-details.page";
import { loginData } from "../test-data/login.data";
import { CartPage } from "../pages/cart.page";

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailsPage: ProductDetailsPage;
  loggedInInventoryPage: InventoryPage;
  cartPage: CartPage;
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

  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect };

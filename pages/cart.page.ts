import { Page, Locator } from "@playwright/test";
import { SideMenu } from "../components/side-menu.component";

export class CartPage {
  static readonly path = "/cart.html";
  readonly sideMenu: SideMenu;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;
  readonly products: Locator;
  readonly removeButton: Locator;
  readonly cartProducts: Locator;
  readonly productNames: Locator;
  constructor(private page: Page) {
    this.sideMenu = new SideMenu(page);
    this.continueShoppingButton = page.locator(
      '[data-test="continue-shopping"]',
    );
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.products = page.locator('[data-test="inventory-item"]');
    this.removeButton = page.getByRole("button", { name: "Remove" });
    this.cartProducts = page.locator('[data-test="inventory-item"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
  }

  private productCardInside(name: string): Locator {
    return this.products.filter({ hasText: name });
  }

  async removeFromCartInside(name: string): Promise<void> {
    await this.productCardInside(name)
      .getByRole("button", { name: "Remove" })
      .click();
  }
}

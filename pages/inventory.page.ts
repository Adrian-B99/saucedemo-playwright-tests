import { Page, Locator } from "@playwright/test";
import { SideMenu } from "../components/side-menu.component";

export class InventoryPage {
  static readonly path = "/inventory.html";
  readonly sideMenu: SideMenu;
  readonly products: Locator;
  readonly productsNames: Locator;
  readonly productsPrices: Locator;
  readonly addToCartButtons: Locator;
  readonly sortContainer: Locator;
  readonly openCartButton: Locator;
  readonly cartBadge: Locator;

  constructor(private page: Page) {
    this.sideMenu = new SideMenu(page);
    this.products = page.locator('[data-test="inventory-item"]');
    this.productsNames = page.locator('[data-test="inventory-item-name"]');
    this.productsPrices = page.locator('[data-test="inventory-item-price"]');
    this.addToCartButtons = page.getByRole("button", { name: "Add to cart" });
    this.sortContainer = page.locator('[data-test="product-sort-container"]');
    this.openCartButton = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }
  async open(): Promise<void> {
    await this.page.goto(InventoryPage.path);
  }

  async sortProducts(order: "az" | "za" | "lohi" | "hilo"): Promise<void> {
    await this.sortContainer.selectOption(order);
  }

  private productCard(name: string): Locator {
    return this.products.filter({ hasText: name });
  }

  async openProduct(name: string): Promise<void> {
    await this.productCard(name)
      .locator('[data-test="inventory-item-name"]')
      .click();
  }

  async addToCart(name: string): Promise<void> {
    await this.productCard(name)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async removeFromCart(name: string): Promise<void> {
    await this.productCard(name)
      .getByRole("button", { name: "Remove" })
      .click();
  }
}

import { Page, Locator } from "@playwright/test";
import { SideMenu } from "../components/side-menu.component";

export class InventoryPage {
  static readonly path = "/inventory.html";
  readonly sideMenu: SideMenu;
  readonly products: Locator;
  readonly productsNames: Locator;
  readonly productsPrices: Locator;
  readonly addToCartButtons: Locator;

  constructor(private page: Page) {
    this.sideMenu = new SideMenu(page);
    this.products = page.locator('[data-test="inventory-item"]');
    this.productsNames = page.locator('[data-test="inventory-item-name"]');
    this.productsPrices = page.locator('[data-test="inventory-item-price"]');
    this.addToCartButtons = page.getByRole("button", { name: "Add to cart" });
  }
  async open(): Promise<void> {
    await this.page.goto(InventoryPage.path);
  }
}

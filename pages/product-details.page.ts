import { Page, Locator } from "@playwright/test";
import { SideMenu } from "../components/side-menu.component";

export class ProductDetailsPage {
  static path(id: number): string {
    return `/inventory-item.html?id=${id}`;
  }
  readonly sideMenu: SideMenu;
  readonly name: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(private page: Page) {
    this.sideMenu = new SideMenu(page);
    this.name = page.locator('[data-test="inventory-item-name"]');
    this.price = page.locator('[data-test="inventory-item-price"]');
    this.addToCartButton = page.getByRole("button", { name: "Add to cart" });
    this.backToProductsButton = page.getByRole("button", {
      name: "Back to products",
    });
  }
}

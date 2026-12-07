import { Page, Locator } from "@playwright/test";
import { SideMenu } from "../components/side-menu.component";

export class CheckoutOverviewPage {
  static readonly path = "/checkout-step-two.html";
  readonly sideMenu: SideMenu;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly product: Locator;
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly productsTotalPrice: Locator;

  constructor(private page: Page) {
    this.sideMenu = new SideMenu(page);
    this.finishButton = page.getByRole("button", { name: "Finish" });
    this.cancelButton = page.getByRole("button", { name: "Cancel" });
    this.product = page.locator('[data-test="inventory-item"]');
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productPrice = page.locator('[data-test="inventory-item-price"]');
    this.productsTotalPrice = page.locator('[data-test="subtotal-label"]');
  }

  private productCheckoutCard(name: string): Locator {
    return this.product.filter({ hasText: name });
  }
}

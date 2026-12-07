import { Page, Locator } from "@playwright/test";
import { SideMenu } from "../components/side-menu.component";

export class CheckoutCompletePage {
  static readonly path = "/checkout-complete.html";
  readonly sideMenu: SideMenu;
  readonly backHomeButton: Locator;
  readonly checkoutHeader: Locator;

  constructor(private page: Page) {
    this.sideMenu = new SideMenu(page);
    this.backHomeButton = page.getByRole("button", { name: "Back Home" });
    this.checkoutHeader = page.locator('[data-test="complete-header"]');
  }
}

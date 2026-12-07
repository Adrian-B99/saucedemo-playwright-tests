import { Page, Locator } from "@playwright/test";
import { SideMenu } from "../components/side-menu.component";
import { checkoutData } from "../test-data/checkout.data";

export class CheckoutInfoPage {
  static readonly path = "/checkout-step-one.html";
  readonly sideMenu: SideMenu;
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly zipCodeField: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  constructor(private page: Page) {
    this.sideMenu = new SideMenu(page);
    this.firstNameField = page.locator('[data-test="firstName"]');
    this.lastNameField = page.locator('[data-test="lastName"]');
    this.zipCodeField = page.locator('[data-test="postalCode"]');
    this.continueButton = page.getByRole("button", { name: "Continue" });
    this.cancelButton = page.getByRole("button", { name: "Cancel" });
    this.errorMessage = page.getByRole("alert");
  }
  async enterData(): Promise<void> {
    await this.firstNameField.fill(checkoutData.checkout.firstName);
    await this.lastNameField.fill(checkoutData.checkout.lastName);
    await this.zipCodeField.fill(checkoutData.checkout.zipCode);
    await this.continueButton.click();
  }
}

import { Page, Locator } from "@playwright/test";

export class SideMenu {
  readonly openButton: Locator;
  readonly closeButton: Locator;
  readonly allItemsLink: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.openButton = page.getByRole("button", { name: "Open Menu" });
    this.closeButton = page.getByRole("button", { name: "Close Menu" });
    this.allItemsLink = page.locator('[data-test="inventory-sidebar-link"]');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  async open(): Promise<void> {
    await this.openButton.click();
  }

  async logout(): Promise<void> {
    await this.open();
    await this.logoutLink.click();
  }
}

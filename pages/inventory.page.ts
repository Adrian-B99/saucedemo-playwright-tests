import { Page, Locator } from "@playwright/test";

export class InventoryPage {
  static readonly path = "/inventory.html";

  constructor(private page: Page) {}
  async open(): Promise<void> {
    await this.page.goto(InventoryPage.path);
  }
}

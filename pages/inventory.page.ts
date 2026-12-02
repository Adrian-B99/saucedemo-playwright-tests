import { Page, Locator } from "@playwright/test";
import { SideMenu } from "../components/side-menu.component";

export class InventoryPage {
  static readonly path = "/inventory.html";
  readonly sideMenu: SideMenu;

  constructor(private page: Page) {
    this.sideMenu = new SideMenu(page);
  }
  async open(): Promise<void> {
    await this.page.goto(InventoryPage.path);
  }
}

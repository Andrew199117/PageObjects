import { Page, Locator } from "@playwright/test";

export class InventoryPage {
    pageHeader: Locator;
    constructor(private page: Page){
this.pageHeader = this.page.locator('[data-test="title]');
    }
}
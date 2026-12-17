import { Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginOage";
import { InventoryPage } from "../pages/InventoryPage";

export class PageFactory {
    static login(page: Page): LoginPage{
        return new LoginPage(page);
    }
        static inventory(page: Page): InventoryPage{
    return new InventoryPage(page);
        }
}
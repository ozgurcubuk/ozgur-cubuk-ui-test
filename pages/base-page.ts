import { expect, type Locator, type Page } from '@playwright/test';

export class BasePage {
    protected readonly page: Page;
    private static readonly baseUrl = "https://insiderone.com";
    protected readonly path: string;

    constructor(page: Page, path: string) {
        this.page = page;
        this.path = path;
    }

    protected goto() {
        return this.page.goto(BasePage.baseUrl+this.path);
    }
}
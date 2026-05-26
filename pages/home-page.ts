import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base-page';

export class HomePage extends BasePage {
    readonly mainSections: Locator;
    readonly lnkCareers: Locator;

    constructor(page: Page) {
        super(page, "/");
        this.mainSections = page.locator('main > section');
        this.lnkCareers = page.locator('a[href*="careers"]', { hasText: "We\'re hiring" });
    }

    async goToHomePage() {
        return this.goto();
    }

    async isAllMainSectionsVisible() {
        const allMainSections = await this.mainSections.all();
        for (const section of allMainSections) {
            await expect(section).toBeVisible();
        }

        return true;
    }
}
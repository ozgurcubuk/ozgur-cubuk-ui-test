import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base-page';

export class CareersPage extends BasePage {
    readonly lnkOpenRoles: Locator;
    readonly btnSeeAllTeams: Locator;

    constructor(page: Page,  protected readonly departmentName: string) {
        super(page, "/careers");
        this.lnkOpenRoles = page.locator('a[href*="#open-roles"]', { hasText: "Explore open roles"});
        this.btnSeeAllTeams = page.getByText('See all teams', {exact: true});
    }

    private async goToCareersPage() {
        return this.goto();
    }

    protected get departmentGrid(): Locator {
        return this.page.locator(`data-department="${this.departmentName}"]`)
    }

    protected get openPositionsLink(): Locator {
        const encodedDeptName = encodeURIComponent(this.departmentName);
        return this.page.locator(`a[href*="?team=${encodedDeptName}"]`)
    }
}
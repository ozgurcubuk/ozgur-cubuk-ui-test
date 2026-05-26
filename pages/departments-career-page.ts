import { type Locator, type Page, expect } from '@playwright/test';
import { CareersPage } from './careers-page';

export class DepartmentsCareerPage extends CareersPage {
    protected readonly lstJobPostings: Locator;
    readonly btnApply: Locator;
    protected readonly ttlPostingName: Locator;
    protected readonly lblLocation: Locator;
    protected readonly lblDepartment: Locator;

    constructor(page: Page, protected readonly departmentName: string) {
        super(page, `/insiderone?team=${departmentName}`);
        this.lstJobPostings = page.locator('div.postings-group .posting');
        this.ttlPostingName = page.locator(".posting-title > h5");
        this.btnApply = page.locator('div.posting-apply');
        this.lblLocation = page.locator('div.posting-categories .location');
        this.lblDepartment = page.locator('div.posting-categories .department');
    }

    async getJobPostingsCount() {
        return await this.lstJobPostings.count();
    }

    async viewOpenPositions() {
        await this.openPositionsLink.click();
    }

    async checkCurrentOpenPositions(postname: RegExp, location: RegExp, department: RegExp): Promise<void> {
        const allPostings = await this.lstJobPostings.all();
        for (const posting of allPostings) {
            await expect(posting.locator(this.ttlPostingName)).toHaveText(postname);
            await posting.click();
            await expect(this.lblLocation).toHaveText(location);
            await expect(this.lblDepartment).toHaveText(department);
            await this.page.goBack();
        }
    }
}
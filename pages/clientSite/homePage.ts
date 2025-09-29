import { Page, Locator, expect } from '@playwright/test';
import { applyMixins } from '../../helpers/mixin';
import { NavPage } from './baseClasses/navPage';

/**
 * This is the page object for the Home Page.
 * @export
 * @class HomePage
 * @typedef {HomePage}
 */
export class HomePage {
    constructor(protected page: Page) {}

    get homeBanner(): Locator {
        return this.page.getByRole('heading', { name: 'conduit' });
    }
    get yourFeedBtn(): Locator {
        return this.page.getByText('Your Feed');
    }
    get globalFeedBtn(): Locator {
        return this.page.getByText('Global Feed');
    }
    get bondarAcademyLink(): Locator {
        return this.page.getByRole('link', {
            name: 'www.bondaracademy.com',
        });
    }
    get noArticlesMessage(): Locator {
        return this.page.getByText('No articles are here... yet.');
    }

    /**
     * Navigates to the home page as Guest.
     * @returns {Promise<void>} Resolves when the navigation is complete.
     */
    async navigateToHomePageGuest(): Promise<void> {
        await this.page.goto(process.env.URL as string);

        await expect(this.homeBanner).toBeVisible();
    }

    /**
     * Navigates to the home page as User.
     * @returns {Promise<void>} Resolves when the navigation is complete.
     */
    async navigateToHomePageUser(): Promise<void> {
        await this.page.goto(process.env.URL as string);

        await expect(this.yourFeedBtn).toBeVisible();
        await expect(this.globalFeedBtn).toBeVisible();
    }
}

/**
 * Interface declaration that tells TypeScript that HomePage
 * also has all the methods and properties from NavPage
 * This enables IntelliSense and type checking for mixed-in functionality
 */
export interface HomePage extends NavPage {}

/**
 * Apply the mixin at runtime
 * This actually copies all NavPage methods to HomePage
 */

applyMixins(HomePage, [NavPage]);

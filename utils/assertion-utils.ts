import {expect, Locator} from '@playwright/test';

export async function verifyElementVsiible(locator:Locator):Promise<void>{
    await expect(locator).toBeVisible();
}

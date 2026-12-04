import{test as base, type Page} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';


type MyFixtures ={
    loginPage : LoginPage;
    productsPage : ProductsPage;
    cartPage : CartPage;
    loggedInPage: LoginPage;
}

type MyWorkerFixtures = {
    workerLabel: string;
};

export const test = base.extend<MyFixtures, MyWorkerFixtures>({
    loginPage: async ({page}, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
        
    },
    productsPage : async ({page}, use) => {
        const productsPage = new ProductsPage(page);
        await use(productsPage);
        
    },
    cartPage:async({page}, use)=>{
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    loggedInPage: async ({ loginPage }, use) => {
        await loginPage.open();
        await loginPage.login('standard_user', 'secret_sauce');

        await use(loginPage);
    },
    workerLabel: [
        async ({}, use, workerInfo) => {
            console.log(`Worker ${workerInfo.workerIndex}: Setup`);

            await use(`Worker-${workerInfo.workerIndex}`);

            console.log(`Worker ${workerInfo.workerIndex}: Teardown`);
        },
        { scope: 'worker' }
    ]
});

export {expect} from '@playwright/test';


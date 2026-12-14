import { log } from 'node:console';
import {test, expect} from '../fixtures/test-fixtures';
import { LoginPage } from '../pages/LoginPage';
import users from '../test-data/users.json';
import { envConfig } from '../config/env';
import { generateInvalidUsername } from '../utils/test-data-utils';
import { verifyElementVsiible } from '../utils/assertion-utils';
import loginTestdata from '../test-data/loginTestdata.json';
import type { LoginTestData } from '../data/login-data.types';

const testData: LoginTestData[] = loginTestdata.map((data) => ({
    scenario: data.scenario,
    username: data.username,
    password: data.password,
    expectedResult: data.expectedResult as LoginTestData['expectedResult']
}));


test.describe('SauceDemo Login Data-Driven tests ', ()=>{
    testData.forEach((data)=>{
        test(`Verify login - ${data.scenario}`, async({loginPage, page})=>{
            await loginPage.open();
            
            await loginPage.login(data.username, data.password);

            if(data.expectedResult==='success'){
                await expect(page).toHaveURL(/inventory\.html/);
            }else{
                await expect(page.locator('[data-test="error"]')).toBeVisible();
            }
        });

    });
});

test("Verify Login is successfull", async({loginPage, page})=>{
    await loginPage.open();
    await loginPage.login(envConfig.username!, envConfig.password!);
    await expect(page).toHaveURL(/inventory\.html/);
    await page.screenshot({
        path:'screenshots/productpage.png',
        fullPage:true
    });

});

test('Verify Login with valid user using JSON data', async({loginPage, productsPage})=>{
    await loginPage.open();

    await loginPage.login(users.validUser.username, users.validUser.password);

    await expect(productsPage.pagetitle).toBeVisible();

});

test('Verify Login with invalid user', async({loginPage, page})=>{
    await loginPage.open();

    const username = generateInvalidUsername();

    await loginPage.login(username, users.invalidUser.password);

    await verifyElementVsiible(loginPage.error);

    //await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('Verify Login with Locked user', async({loginPage, page})=>{
    await loginPage.open();

    await loginPage.login(users.lockedUser.username, users.lockedUser.password);

     await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('Verify logged-in page fixture', async ({ loggedInPage, productsPage }) => {
    await expect(productsPage.pagetitle).toBeVisible();
});

/*test("Automatic screenshot test", async({loginPage, productsPage})=>{
    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await expect(productsPage.pagetitle).toHaveText('WrongTitle');
});*/


test("Verify the Products Page", async ({productsPage, loggedInPage})=>{
    await expect(productsPage.pagetitle).toBeVisible();

    await expect(productsPage.productItems).toHaveCount(6);

    await expect(productsPage.backpackproduct).toBeVisible();

});


test("Verify Backpack Add and Remove from Cart", async({productsPage,loggedInPage, page})=>{

    await productsPage.addBackpackToCart();

    await expect(productsPage.cartbadge).toHaveCount(1);

    await productsPage.removebackpackbutton();

    await expect(productsPage.cartbadge).toHaveCount(0);
    
}); 

test("Verify Cart page", async({loggedInPage, cartPage, productsPage, page})=>{

    await cartPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);

    await expect(cartPage.checkoutBtn).toBeVisible();

    await cartPage.continueShopping();

    await expect(productsPage.pagetitle).toBeVisible();
});

test("Verify Backpack is present in cart", async({loggedInPage, productsPage, cartPage, page})=>{ 

    await productsPage.addBackpackToCart();

    await cartPage.openCart();

    await expect(cartPage.cartTitle).toBeVisible();

    await expect(cartPage.cartItems).toHaveCount(1);
})

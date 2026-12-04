import {type Page, expect, Locator} from '@playwright/test';

export class CartPage{
    constructor(private page: Page){};
    private get cartButton():Locator{
        return this.page.locator('.shopping_cart_link');
    }
    get cartTitle():Locator{
        return this.page.locator('.title');

    }
    get cartItems():Locator{
        return this.page.locator('.cart_item');
    }
    private get continueShoppingBtn():Locator{
        return this.page.getByRole('button', {name:'Continue Shopping'});
    }
    get checkoutBtn():Locator{
        return this.page.getByRole('button', {name:'Checkout'});
    }
    /* private get cartitemsCount(){
        return this.page.locator('.cart-item');
    } */

    async openCart():Promise<void>{
        await this.cartButton.click();
    }
    async continueShopping():Promise<void>{
        await this.continueShoppingBtn.click();
    }

    async checkout():Promise<void>{
        await this.checkoutBtn.click();
    }
}
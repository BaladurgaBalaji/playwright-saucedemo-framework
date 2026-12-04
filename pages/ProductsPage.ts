import {type Page, Locator} from '@playwright/test';
import{expect} from '@playwright/test';

export class ProductsPage{
    constructor(private page:Page){}

    get pagetitle():Locator{
        return this.page.getByText('Products', {exact: true});
    }
    get productItems():Locator{
        return this.page.locator('.inventory_item');
    }
    get backpackproduct():Locator{
        return this.page.getByText('Sauce Labs Backpack', {exact:true});
    }
   
    /* async getProductCount():Promise<number>{
        return await this.productItems.count();
    }
     */

    private get backpackAddToCart():Locator{
        return this.page.locator('#add-to-cart-sauce-labs-backpack');
    }
    
    private get backPackRemoveButton():Locator{
        return  this.page.locator('#remove-sauce-labs-backpack');
    }
   
    get cartbadge(): Locator{
        return this.page.locator('.shopping_cart_badge')
    }
    async addBackpackToCart():Promise<void>{
        await this.backpackAddToCart.click();       
    }
    async getCartBadgeCount():Promise<string>{
        return await this.cartbadge.innerText();
    }
    async removebackpackbutton():Promise<void>{
        await this.backPackRemoveButton.click();
    }

}
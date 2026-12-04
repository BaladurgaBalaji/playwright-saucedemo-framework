import {Locator, type Page} from '@playwright/test';

export class LoginPage{
    constructor (private page: Page){}

    private get usernameInput(): Locator{
        return this.page.getByPlaceholder('Username');
    }
    private get passwordInput():Locator{
        return this.page.getByPlaceholder('Password');

    }
    private get loginButton():Locator{
        return this.page.getByRole('button', {name:'Login'});
    }

    get error():Locator{
        return this.page.locator('[data-test="error"]');
    }
    async open():Promise<void>{
        await this.page.goto('/')
    }
    async login(username:string, password:string):Promise<void>{
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();

    }
    
}
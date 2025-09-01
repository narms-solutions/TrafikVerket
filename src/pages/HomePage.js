import { expect } from "@playwright/test";
import CommonActions from "../commonActions/CommonActions";


export default class HomePage{
    constructor(page){
        this.page=page;
        this.actions=new CommonActions(page)
    }

    async naviagate(url){
        await this.actions.navigate(url)
        
    }
    async acceptCookies(selector, Name){
        await this.actions.clickbyRole(selector, Name)
    }

    async choosePlace(selector, locator, text, role,name, Partialtext){
       
        await this.actions.clickByLocator(selector);
        await this.actions.checkByRole(locator, text);
        await this.actions.assertChecked(locator, text);
        await this.actions.TypeByLocator(role, name)
        await this.actions.clickByfilter(Partialtext);
    }


}
import { expect } from "@playwright/test";

export default class Commonactions{
    constructor(page){
        this.page=page;
    }
    async wait(){
        await this.page.pause();
    }
    async navigate(url){
        await this.page.goto(url)
    }
    async clickbyRole(selector, Name){
        await this.page.getByRole(selector, {name:Name}).click();
    }
    async clickByLocator(selector){
        await this.page.locator(selector).click()
    }
     
    async checkByRole(selector, text){
        await this.page.getByRole(selector, {name:text}).check();
    }

    async assertChecked(role,txt){
        await expect(this.page.getByRole(role, {name:txt})).toBeChecked();
    }
    async TypeByLocator(role, name){
        await this.page.type(role, name);
    }
    async clickByfilter(text){
       const firstLink= await this.page.getByRole('link').filter({hasText:text}).first();
       await firstLink.click();
    }
}
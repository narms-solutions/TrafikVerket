import{test} from '@playwright/test'
import PomManager from '../pages/PomManager';
import data from '../testData/Data.json';
let pm;

test.describe('Navigating to TrafikverketPage', ()=>{

    test.beforeEach('Launch chrome',async({page})=>{
        
        pm= new PomManager(page,data)
    })
    test.afterEach('Closes the browser',async({page})=>{
        await page.close();
    })
    test('Navigate to trafikVerket',async()=>{
        await pm.homePage.naviagate(data.HomePageUrl)
        await pm.homePage.acceptCookies(data.CookiesSelector,data.CookiesName)
        await pm.homePage.choosePlace(data.VäljLänSelector,data.SthlmSelector,data.sthlmText, data.searchSelector, data.searchText,data.searchpartialText)

    })

})
import Commonactions from "../commonActions/CommonActions.js";
import HomePage from "./HomePage.js";

export default class PomManager{
    constructor(page,data){
        this.page=page;
        this.homePage=new HomePage(page);
    }
}
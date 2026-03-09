import { expect,test } from "@playwright/test";
export class Addtocartelement{
    constructor(page){
        this.page=page;
        this.searchicon=page.locator("//a[@class='search__icon']");
        this.searchinput=page.locator("//input[@placeholder='Search']");
        this.prdouct=page.locator("//h3[contains(text(),'Desk Pen Holder - Yellow')]");
        this.variant=page.locator("//button[contains(text(),'Yellow')]");
        this.cartbutton=page.locator("//button[contains(text(),'ADD TO CART')]");
        this.viewcart=page.locator("//button[contains(text(),'View Cart')]");
    }

}
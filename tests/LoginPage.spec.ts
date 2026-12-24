import {test, expect} from "@playwright/test";
import locators from "./LoginPage";

test('login process', async({page})=>{
const runloginpage = new locators (page);
await runloginpage.loginpage("gajendrans", "11112000")
})
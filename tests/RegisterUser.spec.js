const {test,expect} = require('@playwright/test')
//const RegisterUserPage= require('../pageObjects/RegisterUserPage')
//const LoginPage = require('../pageObjects/LoginPage')
const User = require('../utils/User')
const POManager = require('../pageObjects/POManger')

//register a new user
test('@Smoke Register New User', async({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const poManager = new POManager(page);
const regUser = poManager.getRegisterUserPage();
const loginUser = poManager.getLoginPage();
const user = new User();

await user.setUser();
console.log(user);
await loginUser.goTo();
await regUser.registerUser(user);

//validate the new user creation
await expect(page.locator('h1:has-text("Account Created Successfully")')).toBeVisible();
if(page.locator('h1:has-text("Account Created Successfully")').isVisible)
{
    await regUser.returntoLogin.click();
    await loginUser.UserLogin(user);
    await expect(regUser.afterLoginPageTitle).toBeVisible();
}

//await page.pause();


})

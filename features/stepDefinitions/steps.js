const { Given, When, Then } = require('@cucumber/cucumber')
const { expect } = require('@playwright/test')
//const RegisterUserPage = require('../../pageObjects/RegisterUserPage')
//const LoginPage = require('../../pageObjects/LoginPage')
const User = require('../../utils/User')
const POManager = require('../../pageObjects/POManger')

Given('launch the ecommerce application', {timeout : 100*1000}, async function () {
    
    this.poManager = new POManager(this.page);
    this.loginUser = this.poManager.getLoginPage();
    await this.loginUser.goTo();

});


When('new user is registered with the user details', async function () {
    this.user = new User();
    await this.user.setUser();
    console.log(this.user);
    this.regUser =  this.poManager.getRegisterUserPage();
    await this.regUser.registerUser(this.user);
});

Then('new user should be created and login should be successful with that user', {timeout: 100*1000}, async function () {
    await expect(this.page.locator('h1:has-text("Account Created Successfully")')).toBeVisible();
    if (this.page.locator('h1:has-text("Account Created Successfully")').isVisible()) {
        await this.regUser.returntoLogin.click();
        await this.loginUser.UserLogin(this.user);
        await expect(this.regUser.afterLoginPageTitle).toBeVisible();
    }
});

 
         When('the email {string} and password {string} are given for login', async function (email, password) {
        
        this.user = new User();
        this.user.email = email;
        this.user.password = password;
        await this.loginUser.UserLogin(this.user);

         });

          Then('user should be logged in successfully', async function () {
 await expect(this.loginUser.afterLoginPageTitle).toBeVisible();
         });
       
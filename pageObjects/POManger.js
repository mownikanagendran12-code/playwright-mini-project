const LoginPage = require('../pageObjects/LoginPage')
const RegisterUserPage = require('../pageObjects/RegisterUserPage')

class POManager{
    constructor(page)
    {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.registerUserPage = new RegisterUserPage(this.page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getRegisterUserPage()
    {
        return this.registerUserPage;
    }
}

module.exports = POManager;
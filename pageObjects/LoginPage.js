class LoginPage{

    constructor(page)
    {
        this.page = page;
        this.email =  page.locator('#userEmail');
        this.password = page.locator("#userPassword");
        this.loginButton = page.locator('#login');
        this.afterLoginPageTitle = page.locator('p:has-text("Automation Practice")');
   }

    //goto the website
    async goTo()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/");
        await this.page.waitForLoadState("networkidle");
    }

    //login with user details
    async UserLogin(user)
    {
   
    await this.email.fill(user.email);
    await this.password.fill(user.password);
    await this.loginButton.click();
    }
}

module.exports = LoginPage;
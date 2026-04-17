class RegisterUserPage{

    //locators for register new user and login page
    constructor(page){
        
        this.page = page;
        this.registerHereButton = page.locator('a:has-text("Register here")');
        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.email =  page.locator('#userEmail');
        this.mobile =  page.locator('#userMobile');
        this.occupationDropDown = page.locator('[formcontrolname="occupation"]');
        this.femaleGender =  page.getByLabel("Female");
        this.password = page.locator("#userPassword");
        this.confirmPassword = page.locator("#confirmPassword");
        this.requiredCheckbox = page.locator('[formcontrolname="required"]');
        this.loginButton = page.locator('#login');
        this.userCreated = page.locator('h1:has-text("Account Created Successfully")');
        this.returntoLogin = page.locator('button:has-text("Login")');
        this.afterLoginPageTitle = page.locator('p:has-text("Automation Practice")');
    }


    //register the new user with the given user details
    async registerUser(user)
    {
        await this.registerHereButton.click();
        await this.firstName.fill(user.firstName);
        await this.lastName.fill(user.lastName);
        await this.email.fill(user.email)
        await this.mobile.fill(user.phone);
        await this.occupationDropDown.selectOption(user.occupation);
        await this.femaleGender.click();
        await this.password.fill(user.password);
        await this.confirmPassword.fill(user.password);
        await this.requiredCheckbox.click();
        await this.loginButton.click();
        
    }
    
 
}
module.exports = RegisterUserPage;
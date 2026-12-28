

class LoginPage
{

    /**
 * @param {import('@playwright/test').Page} page
 */
constructor(page)
{
    this.page = page;
    this.email = page.locator("#userEmail");
   this.password =  page.locator("#userPassword");
   this.signInButton = page.locator("#login");
}


async goTo()
{
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
}
async signIn(username,pwd)
{
await this.email.fill(username);
await this.password.fill(pwd);
await this.signInButton.click();
await this.page.waitForLoadState('networkidle');
}


}

module.exports = {LoginPage};
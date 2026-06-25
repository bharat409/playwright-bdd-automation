export class SignUpLoginPage {

constructor(page) {

    this.page=page;
    this.name = "//input[@placeholder='Name']";
    this.email = "(//input[@placeholder='Email Address'])[2]";
    this.singUpButton = "//button[text()='Signup']";

}

async enterName(uname) {

    await this.page.locator(this.name).fill(uname);
}

async enterEmail(mail) {

    await this.page.locator(this.email).fill(mail);
}

async clickLoginButton() {

    await this.page.click(this.singUpButton);
}


}
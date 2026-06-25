export class HomePage {

   constructor(page) {

    this.page=page;
    this.signUpLogin = "https://automationexercise.com/";

   }

   async clickSignUpLink() {

    await this.page.click(this.signUpLogin);
   }


}
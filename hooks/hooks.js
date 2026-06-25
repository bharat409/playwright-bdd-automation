import { Before, After } from '@cucumber/cucumber'
import {chromium} from '@playwright/test'
import { QA } from '../config/sitelink.js'

Before("Launching application", async function () {

  this.browser = await chromium.launch({headless: false})
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  await this.page.goto("");
    
})

After("Closing application", async function() {

    this.browser.close();

})
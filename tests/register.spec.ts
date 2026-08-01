import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Register', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
  await expect(page).toHaveTitle(/Register/);

  await page.getByPlaceholder('First Name').fill('Tejas');
  await page.getByPlaceholder('Last Name').fill('Poojari');
  // await page.getByLabel('Address').fill('Bandra (East)');
  await page.locator('textarea[ng-model="Adress"]').fill('123 Main Street');
  await page.locator('input[type="email"]').fill('tejaspoojari02@gmail.com');
  await page.locator('input[type="tel"]').fill('9136803599');
  await page.locator('input[value="Male"]').check();
  // await page.getByRole('radio',{name:"Male"}).check();
  await page.locator('#checkbox1').check();
  await page.locator('#checkbox2').check();
  await page.locator('#checkbox3').check();

  // await page.locator("#msdd").click();
  // await page.getByText('Arabic').click();
  // await page.getByText('Danish').click();
  // await page.getByText('English').click();

  await page.locator("#Skills").selectOption(['Analytics','C','Java']);

  await page.locator("#country").selectOption('India');

  await page.getByPlaceholder('Year').selectOption('2003');
  await page.getByPlaceholder('Month').selectOption('September');
  await page.getByPlaceholder('Day').selectOption('2');

  await page.locator('#firstpassword').fill('abcdefg');
  await page.locator('#secondpassword').fill('abcdefg');

  // Use repository-relative path for the uploaded file so CI runners can find it
  const filePath = path.join(process.cwd(), 'test-data', 'test.pdf');
  if (!fs.existsSync(filePath)) {
    throw new Error(`Test file not found: ${filePath}. Add test-data/test.pdf to the repository or update the path.`);
  }
  await page.setInputFiles('input[type=file]', filePath);

  await page.getByRole('button',{name:"Submit"}).click();


  // await page.locator(".ui-corner-all",{hasText:"Arabic"}).click();
  // await page.locator(".ui-corner-all",{hasText:"Danish"}).click();
  // await page.locator(".ui-corner-all",{hasText:"English"}).click();
  


});

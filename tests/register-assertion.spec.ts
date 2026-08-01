import { test, expect } from '@playwright/test';
import { student } from '../test-data/student-data';

test('Register', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  await expect(page).toHaveTitle(/demosite/);

  await page.getByPlaceholder('First Name').fill(student.fname);
  await page.getByPlaceholder('Last Name').fill(student.sname);

  await page.locator('#userEmail').fill(student.email);
  await page.getByRole('radio',{name: student.gender,exact:true}).check();
//   await page.getByLabel('Male').check();
//   await page.locator('#gender-radio-1').check();

  await page.locator('#userNumber').fill(student.mobile);
  await page.locator('#dateOfBirthInput').fill(student.dob);

  await page.locator('#subjectsInput').fill(student.subject[0]);
  await page.locator('#subjectsInput').press('Enter');
  await page.locator('#subjectsInput').fill(student.subject[1]);
  await page.locator('#subjectsInput').press('Enter');
  await page.locator('#subjectsInput').fill(student.subject[2]);
  await page.locator('#subjectsInput').press('Enter');

  await page.getByRole('checkbox',{name: student.hobbies[0]}).check();
  await page.locator('input[type="checkbox"][value="2"]').check();
  await page.getByLabel(student.hobbies[2]).check();

  await page.locator('#uploadPicture').setInputFiles(student.filepath);

  await page.getByPlaceholder('Current Address').fill(student.address);

  await page.locator('#state').click();
  await page.getByText(student.state).click();

  await page.locator('#city').click();
  await page.getByText(student.city).click();

  await page.getByRole('button',{name:"Submit"}).click();

  
  await expect(page.locator('.modal-header')).toHaveText('Thanks for submitting the form');
  await expect(page.locator('tbody tr').filter({hasText:"Student Name"})).toContainText(`${student.fname} ${student.sname}`);
  await expect(page.locator('tbody tr').filter({hasText:"Student Email"})).toContainText(student.email);
  await expect(page.locator('tbody tr').filter({hasText:"Gender"})).toContainText(student.gender);
  await expect(page.locator('tbody tr').filter({hasText:"Mobile"})).toContainText(student.mobile);
  await expect(page.locator('tbody tr').filter({hasText:"Date of Birth"})).toContainText(student.dateofbirth);
  await expect(page.locator('tbody tr').filter({hasText:"Subject"})).toContainText([student.subject[0]+', '+student.subject[1]+', '+student.subject[2]]);
  await expect(page.locator('tbody tr').filter({hasText:"Hobbies"})).toContainText([student.hobbies[0]+', '+student.hobbies[1]+', '+student.hobbies[2]]);
  await expect(page.locator('tbody tr').filter({hasText:"Picture"})).toContainText(student.picture);
  await expect(page.locator('tbody tr').filter({hasText:"Address"})).toContainText(student.address);
  await expect(page.locator('tbody tr').filter({hasText:"State and City"})).toContainText([student.state+' '+student.city]);
  

});
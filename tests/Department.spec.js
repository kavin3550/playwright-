// tests/Department.spec.js
const { test, expect } = require('@playwright/test');
const xlsx = require('xlsx');
const path = require('path');
const { DepartmentPage } = require('../Pages/Department');
const { ExcelData } = require('../Utils/Filereader');

// Full path to your Excel file
const filePath = path.join(__dirname, '../Data/testdata.xlsx');
const sheetName = 'Depart';

// Read Excel data
const testdata = ExcelData(filePath, sheetName);

test.use({ storageState: 'storageState.json' });

for (let i = 0; i < testdata.length; i++) {
  const data = testdata[i];

  test(`Create Department: ${data.DepartmentName}`, async ({ page }) => {
    const departmentPage = new DepartmentPage(page);
    let status = 'Pass'; // initialize status
    let errormessage = '';

    page.on('dialog', async (dialog) => {
      errormessage = dialog.message();
      await dialog.dismiss();
      status = 'Fail';
    });

    try {

      await page.goto('https://jubilant-darkness-qidltchfum5o.on-vapor.com/admin', {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      });
      await departmentPage.createDepartment({ data });

      console.log(` Pass: ${data.DepartmentName}`);
    } catch (err) {
      status = 'Fail';
      errormessage = err.message;
      console.log(` Fail: ${data.DepartmentName}`);
      console.error('Error details:', err.message);
    } finally {
      // Update status in testdata array
      testdata[i]['Status'] = status;
      testdata[i]['ErrorMessage'] = errormessage;

      // Write updated data back to Excel
      const wb = xlsx.readFile(filePath);
      const newWs = xlsx.utils.json_to_sheet(testdata, { skipHeader: false });
      wb.Sheets[sheetName] = newWs;
      xlsx.writeFile(wb, filePath);
    }
  });
}

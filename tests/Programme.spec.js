// tests/Programme.spec.js
const { test } = require('@playwright/test');
const path = require('path');
const xlsx = require('xlsx');
const { Programmepage } = require('../Pages/Programme.js');
const { ExcelData } = require('../Utils/Filereader');

const excelFilePath = path.join(__dirname, '../Data/testdata.xlsx');
const sheetName = 'Programme';
const excelData = ExcelData(excelFilePath, sheetName);

// Load workbook to write results later
const workbook = xlsx.readFile(excelFilePath);
const worksheet = workbook.Sheets[sheetName];

// Maximum retries for failed testcases
const MAX_RETRIES = 2;

test.describe('Programme Module - Data Driven', () => {
  test('Create all Programmes from Excel (write Pass/Fail)', async ({ page }) => {
    const programmepage = new Programmepage(page);

    await page.goto('https://jubilant-darkness-qidltchfum5o.on-vapor.com/admin', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });

    let rowIndex = 2; // Start from row 2 (skip header)

    for (const row of excelData) {
      // Skip if mandatory fields are missing
      if (!row.ProgrammeCode || !row.ProgrammeName) {
        console.warn(`Skipped: ${row.Testcase} - Missing mandatory data`);
        worksheet[`N${rowIndex}`] = { t: 's', v: 'Skipped' };
        rowIndex++;
        continue;
      }

      let attempt = 0;
      let passed = false;

      while (attempt <= MAX_RETRIES && !passed) {
        try {
          attempt++;
          console.log(`Running testcase: ${row.Testcase} (Attempt ${attempt})`);

          await programmepage.addProgramme({
            code: String(row.ProgrammeCode),
            name: String(row.ProgrammeName),
            shortName: String(row.ShortName || ''),
            type: row.ProgrammeType,
            branch: row.Branch,
            graduateType: row.GraduateType,
            yearOfIntroduction: row.YearOfIntroduction,
            sanctionIntake: row.SanctionIntake,
            affiliationStatus: row.AffiliationStatus,
            accreditationStatus: row.AccreditationStatus,
            departmentId: row.DepartmentId,
            programmeStatus: row.ProgrammeStatus,
            numSemesters: row.NumberOfSemesters,
          });

          console.log(`Passed: ${row.Testcase}`);
          worksheet[`N${rowIndex}`] = { t: 's', v: 'Pass' };
          passed = true;
        } catch (err) {
          console.error(
            `Attempt ${attempt} Failed: ${row.Testcase} - ${err.message}`
          );
          if (attempt > MAX_RETRIES) {
            console.error(`Final Fail: ${row.Testcase}`);
            worksheet[`N${rowIndex}`] = { t: 's', v: 'Fail' };
          } else {
            console.log(`Retrying ${row.Testcase}...`);
          }
        }
      }

      rowIndex++;
    }

    // Save updated Excel
    try {
      xlsx.writeFile(workbook, excelFilePath);
      console.log('Results updated in Excel file successfully.');
    } catch (err) {
      console.error('Error writing to Excel file:', err.message);
    }
  });
});

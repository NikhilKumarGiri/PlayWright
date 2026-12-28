const Exceljs = require('exceljs');
const { test, expect } = require('@playwright/test');

// Opens the downloaded Excel workbook and updates the target cell.
async function writeToExcel(searchValue, replaceValue, changeRowOrColumn, filePath) {
    const workbook = new Exceljs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');

    // Find the row and column that contain the value to update.
    const output = readFromExcel(worksheet, searchValue);

    // Move to the target cell relative to the matched value.
    const cell = worksheet.getCell(output.row + changeRowOrColumn.rowChange, output.column + changeRowOrColumn.columnChange);
    cell.value = replaceValue;
    await workbook.xlsx.writeFile(filePath);
}

// Searches every populated Excel cell for the requested value.
function readFromExcel(worksheet, searchValue) {
    let output = { row: -1, column: -1 };
    worksheet.eachRow((row, rowNumber) => {
        // Check every populated cell in the current row.
        row.eachCell((cell, cellNumber) => {
            if (cell.value === searchValue) {
                output.row = rowNumber;
                output.column = cellNumber;
            }
        });
    });

    return output;
}

test('Upload download validation', async ({ page }) => {
    // Define the Excel value to find and the replacement value.
    const textSearch = "Mango";
    const updateValue = "350";

    // Open the upload/download page.
    await page.goto('https://rahulshettyacademy.com/upload-download-test/');

    // Start listening before clicking Download so the browser download is captured.
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const dl = await download;

    // Get the temporary file path for the downloaded workbook.
    const filePath = await dl.path();

    // Update the price column relative to the Mango fruit-name cell.
    await writeToExcel(textSearch, updateValue, { rowChange: 0, columnChange: 2 }, filePath);

    // Upload the modified workbook back to the page.
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles(filePath);

    // Find the table row for Mango and verify the updated price.
    const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);
});

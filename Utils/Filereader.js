const xlsx = require('xlsx');

function ExcelData(filePath, sheetName) {
    const workbook = xlsx.readFile(filePath);
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = xlsx.utils.sheet_to_json(worksheet, { defval: '' });
    return jsonData.map(row => {
        const cleanRow = {};
        for (let key in row) {
            const newKey = key.replace(/[\r\n\u000B]+/g, '').trim();
            cleanRow[newKey] = row[key];
        }
        return cleanRow;
    });
}

module.exports = { ExcelData };

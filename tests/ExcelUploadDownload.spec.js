const{test,expect,request} = require('@playwright/test')
const ExcelJs = require('exceljs');

let output = {
    row:-1,
    col:-1};

test("ExcelUploadDownload",async({page})=>
{
    const textSearch = "Mango";
    const updateValue =400;

await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
const downloadPromise =  page.waitForEvent('download');
await page.locator("#downloadButton").click();
const download = await downloadPromise;
await download.saveAs("C:\\Users\\arjungupta\\Downloads\\testfile.xlsx");

await WriteExcelData(textSearch,updateValue,"C:\\Users\\arjungupta\\Downloads\\testfile.xlsx");

await page.locator("#fileinput").setInputFiles("C:\\Users\\arjungupta\\Downloads\\testfile.xlsx");

const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
  await expect(desiredRow.locator('#cell-4-undefined')).toContainText(String(updateValue));

}
)

async function WriteExcelData(searchText,updatedValue,url)
{

    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(url);
    const worksheet = workbook.getWorksheet("Sheet1");
output = await readExcelData(searchText,worksheet);
console.log(output);

const cellprice = worksheet.getCell(output.row,output.col+2);
console.log(cellprice.value);

cellprice.value = updatedValue;

await workbook.xlsx.writeFile(url);

console.log(cellprice.value);

}

async function readExcelData(searchText,worksheet)
{
worksheet.eachRow((row,rownumber)=>
{
    row.eachCell((cell,colnumber)=>
    {

        if (cell.value===searchText)
        {
            output.row = rownumber;
            output.col = colnumber;
        }
    })
})
return output;
}

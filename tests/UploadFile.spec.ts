import {test, expect} from "@playwright/test";

test('Upload File', async ({page}) => {
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    // await page.locator('#filesToUpload').setInputFiles("C:/Users/Ajay/Desktop/SAP Login Password.txt")
    await page.locator('#filesToUpload').setInputFiles(["C:/Users/Ajay/Desktop/SAP Login Password.txt","C:/Users/Ajay/Desktop/SAP Notes.txt"])
    await page.locator('#filesToUpload').setInputFiles([])
    // await expect(page.locator('#fileList')).toContainText('SAP Login Password.txt')
    // await expect(page.locator('#fileList')).toContainText('SAP Notes.txt')
    await page.waitForTimeout(3000)
})
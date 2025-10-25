class DepartmentPage {
    constructor(page) {
        this.page = page;
        this.config = page.getByRole('button', { name: ' Configuration 󰅂' });
        this.generalConfig = page.locator('a.nav-link.collapsed[href="#GeneralConfiguration"]');
        this.dept = page.getByRole('link', { name: 'Department', exact: true });
        this.addnewbtn = page.getByRole('link', { name: ' Add New' });
        this.deptcode = page.getByLabel('Department Code *');
        this.deptname = page.getByLabel('Department Name *');
        this.sname = page.getByLabel('Short Name *');
        this.yearDropdown = page.getByRole('option', { name: 'Select Year' })
        this.date = page.getByPlaceholder('Ex:');
        this.subm = page.getByRole('button', { name: 'Submit' });
        this.conf = page.getByRole('button', { name: 'confirm' });
        this.okbtn = page.getByRole('button', { name: 'ok' });
    }

    async createDepartment({ data }) {

        try {
            const { DepartmentCode, DepartmentName, ShortName, YearofEstablishment, OrderNumber } = data;

            // Navigate to Department section
            await this.config.click();
            await this.generalConfig.click();
            await this.dept.click();

            await this.addnewbtn.click();
            await this.deptcode.fill(String(DepartmentCode));
            await this.deptname.fill(DepartmentName);
            await this.sname.fill(String(ShortName));

            // Handle custom dropdown for Year
            await this.yearDropdown.click();
            await this.page.getByRole('option', { name: YearofEstablishment.toString() }).click();


            await this.date.fill(OrderNumber.toString());
            await this.subm.click();
            await this.conf.click();
            await this.okbtn.click();

            console.log(`✅ Department Created: ${DepartmentName}`);

        } catch (error) {
            console.error(`❌ Failed to create ${DepartmentName}: ${error.message}`);
            throw error;
        }
    }
}
module.exports = { DepartmentPage };

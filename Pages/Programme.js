class Programmepage {
    constructor(page) {
        this.page = page;
        this.config = page.getByRole('button', { name: ' Configuration 󰅂' });
        this.generalConfig = page.locator('a.nav-link.collapsed[href="#GeneralConfiguration"]');
        // Locators
        this.programmeLink = page.getByRole('link', { name: 'Programme', exact: true });
        this.addNewButton = page.getByRole('link', { name: 'Add New' });
        this.programmeCodeInput = page.getByRole('textbox', { name: 'Programme Code*' });
        this.programmeNameInput = page.getByRole('textbox', { name: 'Programme Name*' });
        this.shortNameInput = page.getByLabel('Short Name');
        this.programmeTypeSelect = page.getByLabel('Programme Type*');
        this.branchInput = page.getByRole('textbox', { name: 'Branch*' });
        this.graduateTypeSelect = page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Graduate Type*');
        this.yearOfIntroductionSelect = page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Year of Introduction*');
        this.sanctionIntakeInput = page.getByRole('spinbutton', { name: 'Sanction Intake*' });
        this.affiliationStatusSelect = page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Affiliation Status*');
        this.accreditationStatusSelect = page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Status of Accreditation*');
        this.departmentSelect = page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Department Name*');
        this.programmeStatusSelect = page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Status of the Programme*');
        this.numSemestersSelect = page.getByLabel('Number of Semesters*');
        this.submitButton = page.getByRole('button', { name: ' Submit' });
        this.confirmButton = page.getByRole('button', { name: 'confirm' });
        this.okButton = page.getByRole('button', { name: 'ok' });
    }
    async addProgramme(data) {
        await this.config.click();
        await this.generalConfig.click();
        await this.programmeLink.click();
        await this.addNewButton.click();
        await this.programmeCodeInput.fill(data.code);
        await this.programmeNameInput.fill(data.name);
        await this.shortNameInput.fill(data.shortName || '');
        await this.programmeTypeSelect.selectOption(data.type);
        await this.branchInput.fill(data.branch);
        await this.graduateTypeSelect.selectOption(data.graduateType);
        await this.yearOfIntroductionSelect.selectOption(data.yearOfIntroduction);
        await this.sanctionIntakeInput.fill(String(data.sanctionIntake));
        await this.affiliationStatusSelect.selectOption(data.affiliationStatus);
        await this.accreditationStatusSelect.selectOption(data.accreditationStatus);
        await this.departmentSelect.selectOption(data.departmentId);
        await this.programmeStatusSelect.selectOption(data.programmeStatus);
        await this.numSemestersSelect.selectOption(String(data.numSemesters));

        await this.submitButton.click();
        await this.confirmButton.click();
        await this.okButton.click();
    }
}

module.exports = { Programmepage };


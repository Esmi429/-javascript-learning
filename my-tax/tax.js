
// =====================================
// KENYA SALARY TAX CALCULATOR
// =====================================


// FORMAT CURRENCY

function formatCurrency(amount) {

    return Number(amount).toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}


// GET INPUT VALUES

function getValue(id) {

    return Number(document.getElementById(id).value) || 0;

}


// DISPLAY RESULTS

function displayResult(id, amount) {

    document.getElementById(id).textContent =
        formatCurrency(amount);

}


// CALCULATE PAYE

function calculatePAYE(taxableIncome) {

    let tax = 0;

    if (taxableIncome > 0) {
        tax += Math.min(taxableIncome, 24000) * 0.10;
    }

    if (taxableIncome > 24000) {
        tax += Math.min(taxableIncome - 24000, 8333.33) * 0.25;
    }

    if (taxableIncome > 32333.33) {
        tax += Math.min(taxableIncome - 32333.33, 467666.67) * 0.30;
    }

    if (taxableIncome > 500000) {
        tax += Math.min(taxableIncome - 500000, 300000) * 0.325;
    }

    if (taxableIncome > 800000) {
        tax += (taxableIncome - 800000) * 0.35;
    }

    return tax;

}


// MAIN SALARY CALCULATION

function calculateSalary() {

    const basic = getValue("basic_salary");

    const benefits = getValue("benefits");

    const pensionInput = getValue("pension");

    const mortgageInput = getValue("mortgage");

    const medicalInput = getValue("medical");

    const insuranceInput = getValue("insurance");


    // VALIDATION

    const inputs = [
        basic,
        benefits,
        pensionInput,
        mortgageInput,
        medicalInput,
        insuranceInput
    ];

    if (inputs.some(value => value < 0)) {

        alert("Please enter amounts that are zero or greater.");

        return;

    }

    if (basic <= 0) {

        alert("Please enter a valid basic salary.");

        return;

    }


    // RESIDENT STATUS

    const resident = document.getElementById("resident").checked;


    // STEP 1: GROSS SALARY

    const gross = basic + benefits;


    // STEP 2: SHIF

    const shif = gross > 0
        ? Math.max(300, gross * 0.0275)
        : 0;


    // STEP 3: NSSF

    const nssf = Math.min(gross, 108000) * 0.06;


    // STEP 4: HOUSING LEVY

    const nhdf = gross * 0.015;


    // STEP 5: ADDITIONAL PENSION

    const additionalPension = Math.min(
        pensionInput,
        Math.max(0, 30000 - nssf)
    );


    // STEP 6: OTHER ALLOWABLE DEDUCTIONS

    const mortgage = Math.min(mortgageInput, 30000);

    const medical = Math.min(medicalInput, 15000);


    // STEP 7: TAXABLE INCOME

    const taxable = Math.max(
        0,
        gross -
        shif -
        nhdf -
        nssf -
        additionalPension -
        mortgage -
        medical
    );


    // STEP 8: PAYE BEFORE RELIEF

    const grossPaye = calculatePAYE(taxable);


    // STEP 9: PERSONAL RELIEF

    const personalRelief = resident ? 2400 : 0;


    // STEP 10: INSURANCE RELIEF

    const insuranceRelief = resident
        ? Math.min(insuranceInput * 0.15, 5000)
        : 0;


    // STEP 11: PAYE AFTER RELIEF

    const paye = Math.max(
        0,
        grossPaye - personalRelief - insuranceRelief
    );


    // STEP 12: TOTAL DEDUCTIONS

    const total =
        shif +
        nssf +
        nhdf +
        paye +
        pensionInput +
        medicalInput;


    // STEP 13: NET SALARY

    const net = gross - total;


    // STEP 14: EMPLOYER CONTRIBUTIONS

    const employerNssf = nssf;

    const employerHousing = nhdf;

    const employerTotal =
        employerNssf + employerHousing;


    // DISPLAY RESULTS

    displayResult("basic", basic);

    displayResult("benefit", benefits);

    displayResult("gross", gross);

    displayResult("nhif", shif);

    displayResult("nssf", nssf);

    displayResult("nhdf", nhdf);

    displayResult("taxable", taxable);

    displayResult("gross_paye", grossPaye);

    displayResult("personal_relief", personalRelief);

    displayResult("insurance_relief", insuranceRelief);

    displayResult("paye", paye);

    displayResult("total", total);

    displayResult("net", net);

    displayResult("net_table", net);

    displayResult("employer_nssf", employerNssf);

    displayResult("employer_housing", employerHousing);

    displayResult("employer_total", employerTotal);

}


// CONNECT FORM TO JAVASCRIPT

document.addEventListener("DOMContentLoaded", function() {

    const taxForm = document.getElementById("tax_form");

    taxForm.addEventListener("submit", function(event) {

        event.preventDefault();

        calculateSalary();

    });


    // RESET RESULTS

    taxForm.addEventListener("reset", function() {

        setTimeout(function() {

            const resultIds = [
                "basic",
                "benefit",
                "gross",
                "nhif",
                "nssf",
                "nhdf",
                "taxable",
                "gross_paye",
                "personal_relief",
                "insurance_relief",
                "paye",
                "total",
                "net",
                "net_table",
                "employer_nssf",
                "employer_housing",
                "employer_total"
            ];

            resultIds.forEach(function(id) {

                displayResult(id, 0);

            });

        }, 0);

    });

});


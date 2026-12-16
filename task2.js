
// Enter basic salary and benefits
let basicSalary = Number(prompt("Enter basic salary:"));
let benefits = Number(prompt("Enter benefits:"));

// Calculate gross salary
let grossSalary = basicSalary + benefits;

// Calculate NHIF
let nhif;

if (grossSalary <= 5999) {
    nhif = 150;
} else if (grossSalary <= 7999) {
    nhif = 300;
} else if (grossSalary <= 11999) {
    nhif = 400;
} else if (grossSalary <= 14999) {
    nhif = 500;
} else if (grossSalary <= 19999) {
    nhif = 600;
} else if (grossSalary <= 24999) {
    nhif = 750;
} else if (grossSalary <= 29999) {
    nhif = 850;
} else if (grossSalary <= 34999) {
    nhif = 900;
} else if (grossSalary <= 39999) {
    nhif = 950;
} else if (grossSalary <= 44999) {
    nhif = 1000;
} else if (grossSalary <= 49999) {
    nhif = 1100;
} else if (grossSalary <= 59999) {
    nhif = 1200;
} else if (grossSalary <= 69999) {
    nhif = 1300;
} else if (grossSalary <= 79999) {
    nhif = 1400;
} else if (grossSalary <= 89999) {
    nhif = 1500;
} else if (grossSalary <= 99999) {
    nhif = 1600;
} else {
    nhif = 1700;
}

console.log("Basic Salary: KSh " + basicSalary);
console.log("Benefits: KSh " + benefits);
console.log("Gross Salary: KSh " + grossSalary);
console.log("NHIF: KSh " + nhif);

// Calculate NSSF
let nssfSalary = Math.min(grossSalary, 18000);
let nssf = nssfSalary * 0.06;
console.log("NSSF: KSh " + nssf);

//Calculate NHDF
let nhdf = grossSalary * 0.015;
console.log("NHDF: KSh " + nhdf);

//Calculate total deductions
let totalDeductions = nhif + nssf + nhdf;
console.log("Total Deductions: KSh " + totalDeductions);

//Calculate taxable income
let taxableIncome = grossSalary - totalDeductions;

console.log("Taxable Income: KSh " + taxableIncome);

// Calculate PAYE

let taxBeforeRelief = 0;

// First 24,000 taxed at 10%
taxBeforeRelief += Math.min(taxableIncome, 24000) * 0.10;

// Next 8,333 taxed at 25%
taxBeforeRelief += Math.min(
    Math.max(taxableIncome - 24000, 0), 8333
) * 0.25;

// Next 467,667 taxed at 30%
taxBeforeRelief += Math.min(
    Math.max(taxableIncome - 32333, 0), 467667
) * 0.30;

// Next 300,000 taxed at 32.5%
taxBeforeRelief += Math.min(
    Math.max(taxableIncome - 500000, 0), 300000
) * 0.325;

// Amount above 800,000 taxed at 35%
taxBeforeRelief += Math.max(taxableIncome - 800000, 0) * 0.35;

//personal relief
let personalRelief = 2400;

let paye = Math.max(taxBeforeRelief - personalRelief, 0);

let netSalary = taxableIncome - paye;


console.log("Tax Before Relief: KSh " + taxBeforeRelief);
console.log("Personal Relief: KSh " + personalRelief);
console.log("PAYE: KSh " + paye);

console.log("NET SALARY: KSh " + netSalary);


let netSalary = grossSalary - (nhif + nhdf + nssf + paye);

// STEP 10: Display Net Salary

console.log("Gross Salary: KSh " + grossSalary);
console.log("NHIF: KSh " + nhif);
console.log("NHDF: KSh " + nhdf);
console.log("NSSF: KSh " + nssf);
console.log("PAYE: KSh " + paye);

console.log("Net Salary: KSh " + netSalary);
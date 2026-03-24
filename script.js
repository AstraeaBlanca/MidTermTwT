let pDets = document.createElement("p");
let calcButton = document.createElement("button");
let initText = document.createElement("p");
let initLoan = document.createElement("input");
let downText = document.createElement("p");
let downPay = document.createElement("input");
let loanText = document.createElement("p");
let loanTerm = document.createElement("input");
let br1 = document.createElement("br");
let br2 = document.createElement("br");
let inpDiv = document.createElement("div");
let resultDiv = document.createElement("div");

let termInMonths = Number(loanTerm.value) * 12;
let principle = initLoan.value - (initLoan.value * (0 + (downPay.value / 100)));
let interest = 0.00575;
let monthlyInterest = interest / 12;
let monthlyPay = ((monthlyInterest * principle) / (1 - Math.pow(1 + monthlyInterest, - loanTerm.value))).toFixed(2);
let totInterest = (monthlyPay * loanTerm.value) - principle;
let totLoan = principle + totInterest;

let remainingBal = principle - monthlyPay;
let inerestPaid = remainingBal * termInMonths;

document.body.appendChild(pDets);
document.body.appendChild(inpDiv);
inpDiv.appendChild(initText);
inpDiv.appendChild(initLoan);
inpDiv.appendChild(br1);
inpDiv.appendChild(downText);
inpDiv.appendChild(downPay);
inpDiv.appendChild(br2);
inpDiv.appendChild(loanText);
inpDiv.appendChild(loanTerm);
document.body.appendChild(calcButton);
document.body.appendChild(resultDiv);

pDets.innerHTML = "Eris Thompson, cthompson16@my.waketech.edu, 3/24/2026";
initText.innerHTML = "Loan Amount: ";
downText.innerHTML = "Down Payment Percentage: ";
loanText.innerHTML = "Duration of Loan in Years: ";
calcButton.textContent = "Calculate";


calcButton.addEventListener("click", function(){
    let month = 1;
    let startAmount = principle;

    let info = {"loan Term": Number(loanTerm.value),
                "Annual Inerest Rate": "5.75%",
                "Principle Amount":  startAmount,
                "Total Interest Paid": totInterest,
                "Total Loan Cost": totLoan,
                "Monthly Payment": monthlyPay
        };

    if(month == 1){
        resultDiv.innerHTML = "";
    }

    resultDiv.innerHTML += "Month " + month + " ";

    resultDiv.innerHTML += info["loan Term"] + " ";
    resultDiv.innerHTML += info["Annual Inerest Rate"] + " ";
    resultDiv.innerHTML += info["Principle Amount"] + " ";
    resultDiv.innerHTML += info["Total Interest Paid"] + " ";
    resultDiv.innerHTML += info["Total Loan Cost"] + " ";
    resultDiv.innerHTML += info["Monthly Payment"] + " ";

    while (startAmount > 0){
        info = {"loan Term": Number(loanTerm.value),
                "Annual Inerest Rate": "5.75%",
                "Principle Amount":  startAmount,
                "Total Interest Paid": totInterest,
                "Total Loan Cost": totLoan,
                "Monthly Payment": monthlyPay
        };

        resultDiv.innerHTML += info;
        month++;
    }
});



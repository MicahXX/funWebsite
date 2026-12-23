let button = document.getElementById("click")
let amount = document.getElementById("amount")
let goal = document.getElementById("goal")

let amountClicked = 0;
let startTime = performance.now();

button.addEventListener("click", (event) => {
    amountClicked++;
    let cps = (amountClicked/((performance.now()-startTime)/1000));
    amount.textContent = `Amount: ${amountClicked} (${cps.toPrecision(3)} CPS)`;
    if (amountClicked == 100) {
        amount.textContent = "GG YOU WON"

        button.hidden = true;
        goal.hidden = true;

        var styleSheet = document.createElement("style")
        styleSheet.textContent = styles
        document.head.appendChild(styleSheet)
    }
});

var styles = `
    p {
        padding-top: 300px;
    }
`  
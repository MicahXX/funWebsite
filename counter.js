let button = document.getElementById("click")
let amount = document.getElementById("amount")
let goal = document.getElementById("goal")

let amountClicked = 0;

button.addEventListener("click", (event) => {
    amountClicked++;
    amount.textContent = `Amount: ${amountClicked}`;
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
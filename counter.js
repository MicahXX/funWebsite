let button = document.getElementById("click")
let amount = document.getElementById("amount")
let goal = document.getElementById("goal")
let reset = document.getElementById("reset")

let amountClicked = 0;
let startTime = null; // cant use performance now tbh

// make the time start on first click 
button.addEventListener("click", (event) => {
    amountClicked++;
    if (startTime === null) {
        startTime = performance.now();
    }
    let cps = (amountClicked/((performance.now()-startTime)/1000));
    if (cps === Infinity) {
        cps = 1;
    }
    amount.textContent = `Amount: ${amountClicked} (${cps.toPrecision(3)} CPS)`;
    if (amountClicked == 100) {
        // apply color yellow ig 
        var styleSheet = document.createElement("style")
        styleSheet.textContent = styles
        document.head.appendChild(styleSheet)

        goal.textContent = "GG YOU WON"
        amount.textContent = `CPS: ${cps.toPrecision(3)}, Time: ${((performance.now()-startTime)/1000).toPrecision(3)}s`;
        button.hidden = true;
        
        // reset button
        reset.hidden = false;
        reset.textContent = "Click to play again";
        reset.addEventListener("click", (event) => {
            amountClicked = 0;
            startTime = null;
            amount.textContent = `Amount: ${amountClicked} (${cps.toPrecision(3)} CPS)`;
            goal.textContent = "REACH 100";
            button.hidden = false;
            reset.hidden = true;
            reset.textContent = "";
            cps = 0;
        });
    }
});

var styles = `
    p {
        color: yellow;
    }
`  
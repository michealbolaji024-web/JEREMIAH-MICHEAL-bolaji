let askingPrice = 5000;
let minPrice = 3500;


function checkOffer() {
    let offer = Number(document.getElementById("offer").value);
    let result = document.getElementById("result");
    result.innerHTML = "";

    if (offer >= askingPrice) {
        result.innerHTML = "Deal! You go carry am go.";
    } else if (offer >= minPrice) {
        result.innerHTML = "Abeg add small money.";
    } else {
        result.innerHTML = "Ah ah, that price too low o!";
    }
}

function simulateRounds() {
    let result = document.getElementById("result");
    result.innerHTML = "";

    let offer = 2000;

    for (let round =1; round <= 5; round++) {

        let message;

        if (offer >= askingPrice) {
            message = "Deal! You go carry am go.";
        }else if (offer >= minPrice){
            message = "Abeg add small money.";
        }else{
            message = "Ah ah, that price too low o!";
        }

        result.innerHTML +=
            `Round ${round}: ₦${offer} - ${message}<br>`;
            
        offer += 500;
    }
}

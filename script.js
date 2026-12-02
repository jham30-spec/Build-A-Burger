//Step 1 create our lists
//Data Abstraction
let burgerNames = ["Classic Burger", "Cheeseburger", "Bacon Burger", "Veggie Burger"];
let burgerPrices = [7, 8, 9, 7];
let toppingNames = ["Cheese", "Bacon", "Lettuce", "Tomato", "Pickles", "Jalapeños"];
let toppingPrices = [1, 2, 0.50, 0.50, 0.50, 0.50];
let selectedToppings = [];


//Step 2 Get the Burger
//List Indexes
function buildOrder() {
    let burgerName = document.getElementById("burger").value;
    let index = burgerNames.indexOf(burgerName);
    let burgerPrice = burgerPrices[index];
    let toppingTotal = 0;
    selectedToppings = [];
    //Get the Toppings
    let boxes = document.querySelectorAll(".topping"); 
    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) {
            let topping = boxes[i].value;
            let position = toppingNames.indexOf(topping);
            selectedToppings.push(topping);
            toppingTotal += toppingPrices[position];

        }
    }
    //Calculate the total
    let total = calculateTotal(burgerPrice, toppingTotal);
    document.getElementById("total").textContent = "Total: $" + total.toFixed(2);

    //Display the Order
    let output = "<h3>" + burgerName + "</h3>";
    for (let i = 0; i < selectedToppings.length; i++) {
        output += "<p>+ " + selectedToppings[i] + "</p>";
    }
    let message = getMessage(total);
    output += "<p>" + message + "</p>";
    document.getElementById("orderOutput").innerHTML = output;
}



//Step 3 Calculate Price

function calculateTotal(burgerPrice, toppingTotal) {
    return burgerPrice + toppingTotal;
}


//Custom Message


function getMessage(total) {
    if (total >= 12) {
        return "Premium Burger!";
    }else{
        return "Great Choice!";
    }
}
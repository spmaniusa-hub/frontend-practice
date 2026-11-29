// console.log(document)
// console.log(document.title)
// console.log(document.body)


// select HTML elements using JS

// // A. Select by ID --> getElementById()

// let logo = document.getElementById('brand-logo');

// console.log(logo); 

// // A. Select by class --> getElementsByClassName()

// let cakeCards = document.getElementsByClassName('cake-card');
// console.log(cakeCards)
// console.log(cakeCards.length) //3
// console.log(cakeCards[0]) // 
// console.log(cakeCards[1])//
// console.log(cakeCards[2])//
// cakeCards[0].style.backgroundColor = '#fff0e8';


// // make the cake store interactive using onClick.


// 1. Create an order counter
let orderCount = 0;


// 2. Select the counter display from HTML
let countDisplay = document.getElementById("orderCount");


// 3. Create a function to handle cake orders
function placeOrder(cakeName, messageId) {

    // Increase the order count
    orderCount = orderCount + 1;

    // Update the number displayed on the webpage
    countDisplay.textContent = orderCount; //1, 2

    // Find the correct message paragraph
    let messageElement = document.getElementById(messageId); // paragraph element

    // Display the confirmation message
    messageElement.textContent =
        "Your " + cakeName + " order has been received!";

}















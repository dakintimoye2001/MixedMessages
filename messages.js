// Function to store quotes 

function random() {
    let quotes = ['Time is Money' , "Only women, children, and dogs are loved unconditionally. A man is only loved on the condition that he provides something", 'Wealth is the ability to fully experience life' ];

    let randomIndex = Math.floor(Math.random() * quotes.length)
    
    let randomQuote = quotes[randomIndex];

    return randomQuote;

}



console.log(random()); 
console.log(random()); 
console.log(random()); 
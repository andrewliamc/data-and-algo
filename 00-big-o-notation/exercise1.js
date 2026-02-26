// What is the Big O of the below function? (Hint, you may want to go line by line)
function funChallenge(input) {
    let a = 10; // --> 1
    a = 50 + 3; // --> 1 + 1 = 2

    for (let i = 0; i < input.length; i++) { // --> 1 + (n +1) + 1
        anotherFunction(); // --> n
        let stranger = true; // --> n
        a++; // --> n
        // Total for the loop: 1 + (n + 1) + 1 + n + n + n = 3n + 3
    }
    return a; // --> 1 
}

// The total time complexity of the function can be calculated by summing up the time complexities of each line:
// 1 (for the first line) + 2 (for the second line) + (3n + 3) (for the loop) + 1 (for the return statement)
// This simplifies to: 1 + 2 + 3n + 3 + 1 = 3n + 7
// In Big O notation, we drop the constants (as n -> infinity) and lower order terms, resulting in O(n).

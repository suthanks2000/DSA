// Write a function that returns the count of digits in a number.
// Output for 345: 3

function countDigits(n) {
    n = Math.abs(n);
    if (n === 0) {
        return 1;
    }

    let count = 0;
    while (n > 0) {
        n = Math.floor(n / 10);
        count++;
    }
    return count;
}

let num = 345;
let result = countDigits(num);

console.log(result);

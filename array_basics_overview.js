// Array basics: searching, counting, and finding values.

function searchElement(arr, target) {
    for (let index = 0; index < arr.length; index++) {
        if (arr[index] === target) {
            return index;
        }
    }

    return -1;
}

const searchExample = [4, 2, 0, 10, 8, 30];
const resultIndex = searchElement(searchExample, 30);
console.log("result index is:", resultIndex);

function countNegatives(arr) {
    let count = 0;

    for (let index = 0; index < arr.length; index++) {
        if (arr[index] < 0) {
            count++;
        }
    }

    return count;
}

const negativeCountExample = [4, 2, -19, 0, 10, -3, 8, -45, 30];
const totalNegativeCount = countNegatives(negativeCountExample);
console.log("total negative count:", totalNegativeCount);

function findLargestNumber(arr) {
    let largest = -Infinity;

    for (let index = 0; index < arr.length; index++) {
        if (arr[index] > largest) {
            largest = arr[index];
        }
    }

    return largest;
}

const largestNumberExample = [4, 2, 19, 0, 10, 3, 8, 45, 30];
const largestNumber = findLargestNumber(largestNumberExample);
console.log("largest number:", largestNumber);

function findSmallestNumber(arr) {
    let smallest = Infinity;

    for (let index = 0; index < arr.length; index++) {
        if (arr[index] < smallest) {
            smallest = arr[index];
        }
    }

    return smallest;
}

const smallestNumberExample = [4, 2, 19, 0, 10, 3, 8, 45, 30, -23, -1];
const smallestNumber = findSmallestNumber(smallestNumberExample);
console.log("smallest number:", smallestNumber);

function findSecondLargestNumber(arr) {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (let index = 0; index < arr.length; index++) {
        const number = arr[index];

        if (number > largest) {
            secondLargest = largest;
            largest = number;
        } else if (number < largest && number > secondLargest) {
            secondLargest = number;
        }
    }

    return secondLargest;
}

const secondLargestExample = [4, 2, 89, 0, 10, 3, 8, 45, 30, -23, -1];
const secondLargestNumber = findSecondLargestNumber(secondLargestExample);
console.log("second largest number:", secondLargestNumber);

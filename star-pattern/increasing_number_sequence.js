// Increasing number sequence
// Answer:
// 1
// 2
// 3
// 4
// 5
// 6
let n = 6;
for (let i = 0; i < n; i++) {
    let row = 0;
    for (let j = 0; j < i + 1; j++) {
        row = j + 1;
    }

    console.log(row);
}

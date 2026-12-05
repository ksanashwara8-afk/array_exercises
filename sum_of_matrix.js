const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];

const result = matrix.flatMap((no) => no).reduce((sum, i) => sum + i);

console.log(result);

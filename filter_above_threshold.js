const filterAbove = (array, threshold) => {
    return array.filter((element) => element > threshold);
};
console.log(filterAbove([2, 4, 6], 2));

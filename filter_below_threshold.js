const filterBelow = (array, threshold) => {
    return array.filter((element) => element < threshold);
};
console.log(filterBelow([2, 4, 6], 6));

const areEqual = (array1, array2) => {
    if (array1.length !== array2.length) return false;
    for (let i = 0; i < array1.length; i++) {
        if (typeof array1[i] && typeof array2[i] === "object") {
            if (!areEqual(array1[i], array2[i])) return false;
        } else if (array1[i] !== array2[i]) return false;
    }
    return true;
};
console.log(areEqual([[2, [2], 3], 2], [[2, [2], 3], 2]));

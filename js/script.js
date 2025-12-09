"use strict";

function removeElementCycle(array, item) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === item) {
      array.splice(i, 1);
      return;
    }
  }
}

function removeElementIndex(array, item) {
  const index = array.indexOf(item);
  if (index !== -1) {
    array.splice(index, 1);
  }
}

const originalArray = [1, 2, 3, 4, 5, 6, 7];
const array1 = [...originalArray];
const array2 = [...originalArray];
removeElementCycle(array1, 5);
removeElementIndex(array2, 5);
console.log("Original:", originalArray);
console.log("Result cycle:", array1);
console.log("Result indexOf:", array2);

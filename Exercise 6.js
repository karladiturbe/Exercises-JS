//Exercise 6 ??
let disorderNumbers = [3, 6, 12, 5, 100, 1];
function bubbleSort(arr2) {
  for (let n = 0; n < arr2.length - 1; n++) {
    for (let m = 0; m < arr2.length - 1 - n; m++) {
      if (arr2[m] > arr2[m + 1]) {
        let temp = arr2[m];
        arr2[m] = arr2[m + 1];
        arr2[m + 1] = temp;
      }
    }
  }
   return arr2;
}
 console.log(bubbleSort(disorderNumbers));
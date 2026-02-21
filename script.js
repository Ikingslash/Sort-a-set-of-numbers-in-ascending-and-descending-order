// Function to sort numbers in ascending order
function ascendingOrder() {
  let numbers = [5, 2, 9, 1, 5, 6];
  numbers.sort(function (a, b) {
    return a - b;
  });
  console.log(numbers);
}
ascendingOrder();

function descendingOrder() {
  let numbers = [5, 2, 9, 1, 5, 6];
  numbers.sort(function (a, b) {
    return b - a;
  });
  console.log(numbers);
}
descendingOrder();

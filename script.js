// ამოცანა 1: მარტივი

console.log(findMaxNumber([1, 5, 2, 9, 3]));
console.log(findMaxNumber([-10, -5, -2, -1]));
console.log(findMaxNumber([100]));

function findMaxNumber(numbers) {
  let maxNumber = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (maxNumber < numbers[i]) {
      maxNumber = numbers[i];
    }
  }

  return maxNumber;
}

// ამოცანა 2: საშუალო

console.log(isPalindrome("A man, a plan, a canal: Panama"));
console.log(isPalindrome("race a car"));
console.log(isPalindrome("level"));

function isPalindrome(text) {
  let normalizedText = text.toLowerCase().replace(/[^a-z0-9]/g, "");

  return normalizedText === normalizedText.split("").reverse().join("");
}

// ამოცანა 3: რთული

console.log(findMissingNumber([3, 1, 4, 6, 2]));
console.log(findMissingNumber([1, 2, 3, 5]));
console.log(findMissingNumber([9, 6, 4, 2, 3, 5, 7, 1]));

function findMissingNumber(numbers) {
  const n = numbers.length + 1;

  const naturalNumbersSum = (n * (n + 1)) / 2;
  let givenNumbersSum = 0;

  for (let i = 0; i < numbers.length; i++) {
    givenNumbersSum += numbers[i];
  }

  return naturalNumbersSum - givenNumbersSum;
}

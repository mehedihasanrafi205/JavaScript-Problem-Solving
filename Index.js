//* Problem 1: Reverse a String
//! Goal: Given a string, return the reversed version

function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result = result + str[i];
  }

  return result;
}

console.log(reverseString("hello"));

//* Problem 2: Count Vowels in a String
//! Goal: Count how many vowels are in the given string

function countVowels(str) {
  let vowels = "aeiou";

  let count = 0;

  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("programming"));

//* Problem 3: Check Palindrome
//! Goal: Check if a word is same from front and back

function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");

  if (str === reversed) {
    return true;
  } else {
    return false;
  }
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));

//* Problem 4: Find Maximum Number
//! Goal: Find the biggest number from an array

function findMax(arr) {
  let max = arr[0];

  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }

  return max;
}

console.log(findMax([5, 1, 9, 3]));

//* Problem 5: Remove Duplicates
//! Goal: Remove duplicate numbers and keep only unique values

function removeDuplicates(arr) {
  let uniqueArray = [];

  for (let num of arr) {
    if (!uniqueArray.includes(num)) {
      uniqueArray.push(num);
    }
  }

  return uniqueArray;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

//* Problem 6: Sum of All Numbers in an Array
//! Goal: Return the sum of all numbers in the array

function sumArray(arr) {
  let sum = 0;

  for (let num of arr) {
    sum = sum + num;
  }

  return sum;
}

console.log(sumArray([1, 2, 3, 4]));

//* Problem 7: Find Even Numbers in an Array
//! Goal: Return all even numbers from the array

function findEvenNumbers(arr) {
  let evenNumbers = [];

  for (let num of arr) {
    if (num % 2 === 0) {
      evenNumbers.push(num);
    }
  }

  return evenNumbers;
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));

//* Problem 8: Capitalize First Letter of Each Word
//! Goal: Capitalize the first letter of every word in a string

function capitalizeWords(str) {
  let words = str.split(" ");
  let result = [];

  for (let word of words) {
    let capitalWord = word[0].toUpperCase() + word.slice(1);
    result.push(capitalWord);
  }

  return result.join(" ");
}

console.log(capitalizeWords("hello world"));

//* Problem 9: Factorial of a Number
//! Goal: Calculate factorial using a loop

function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result = result * i;
  }

  return result;
}

console.log(factorial(5));

//* Problem 10: PingPong Challenge
//! Goal: Print Ping, Pong, or PingPong based on number rules

function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

pingPong();

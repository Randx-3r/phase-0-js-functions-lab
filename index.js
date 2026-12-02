// 1. Returns a numeric tax amount 
function calculateTax(amount) {
  const taxRate = 0.1;
  return amount * taxRate;
}

// 2. Converts input string to uppercase
function convertToUpperCase(str) {
  return String(str).toUpperCase();
}

// 3. Returns the larger of two numbers
function findMaximum(a, b) {
  return a >= b ? a : b;
}

// 4. Returns true/false for a palindrome, ignoring case
function isPalindrome(str) {
  const normalized = String(str).toLowerCase();
  const reversed = normalized.split("").reverse().join("");
  return normalized === reversed;
}

// 5. Calculates discounted price (assumes discount is a percentage like 15 for 15%, 
function calculateDiscountedPrice(price, discountPercent) {
  return price - price * (discountPercent / 100);
}

// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };
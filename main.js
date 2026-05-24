// Tasks
// 1. Write a function named reverseString that takes a string as input.
function reverseString(string) {
    //Base Case: Return the string itself if it contains only one character
    if (string.length <= 1) {
        return string;    
    } else {
        //Recursive Case: Reverse the string by concatenating the last character of the string with the result of the recursive call on the remaining part of the string
        return string[string.length - 1] + reverseString(string.slice(0, -1));
    }
    
    
}
// 3. Test the function with various string inputs to verify its correctness.
console.log(reverseString("i"));
console.log(reverseString("hello"));
console.log(reverseString("recursion"));
console.log(reverseString("a"));
console.log(reverseString(""));



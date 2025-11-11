

/* Tasks
1. Write a function named reverseString that takes a string as input.
2. The function should:
○ Return the string itself if it contains only one character (base case).
○ Use recursion to reverse the string by concatenating the last character
of the string with the result of the recursive call on the remaining part
of the string (recursive case).
3. Test the function with various string inputs to verify its correctness.

What should your base case be (the condition where recursion stops)?

How do you get the last character of a string?

How do you get the remaining string (everything except the last character)?

How do you combine those pieces to build the reversed version*/

reverseString("hello"); // Outputs: "olleh"
reverseString("recursion"); // Outputs: "noisrucer"
reverseString("a"); // Outputs: "a"
reverseString(""); 


function reverseString(string){
    if(string.length === 0){
        return string;
    } 
      let lastCharacter= string.slice(string.length- 1);
      let subString = string.substring(0,string.length-1);
      let result = lastCharacter + reverseString(subString);
      console.log("Returning:", result);
      return result;
};


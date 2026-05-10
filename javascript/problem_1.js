function isPalindrome(str) {
    if (typeof str !== 'string' || str.length === 0) {
        return false;
    }
    
    let cleaned = '';
    const lowerStr = str.toLowerCase();
    
    for (let i = 0; i < lowerStr.length; i++) {
        const code = lowerStr.charCodeAt(i);
        if ((code >= 97 && code <= 122) || (code >= 48 && code <= 57)) {
            cleaned += lowerStr[i];
        }
    }
    
    let reversed = '';
    for (let i = cleaned.length - 1; i >= 0; i--) {
        reversed += cleaned[i];
    }
    
    return cleaned === reversed;
}

console.log('=== PALINDROME CHECKER ===');
console.log('isPalindrome("racecar"):', isPalindrome('racecar'));
console.log('isPalindrome("hello"):', isPalindrome('hello'));
console.log('isPalindrome("A man, a plan, a canal: Panama"):', isPalindrome('A man, a plan, a canal: Panama'));
console.log('isPalindrome("12321"):', isPalindrome('12321'));
console.log('isPalindrome("race a car"):', isPalindrome('race a car'));
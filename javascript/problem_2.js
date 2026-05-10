function fizzBuzz(n) {
    if (typeof n !== 'number' || n <= 0) {
        console.log('Please provide a positive number');
        return [];
    }
    
    const result = [];
    
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result.push('FizzBuzz');
        } else if (i % 3 === 0) {
            result.push('Fizz');
        } else if (i % 5 === 0) {
            result.push('Buzz');
        } else {
            result.push(i.toString());
        }
    }
    
    return result;
}

function printFizzBuzz(n) {
    if (typeof n !== 'number' || n <= 0) {
        console.log('Please provide a positive number');
        return;
    }
    
    console.log(`\n=== FIZZBUZZ (1 to ${n}) ===`);
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log('FizzBuzz');
        } else if (i % 3 === 0) {
            console.log('Fizz');
        } else if (i % 5 === 0) {
            console.log('Buzz');
        } else {
            console.log(i);
        }
    }
}

console.log('FizzBuzz(15) output:', fizzBuzz(15));
printFizzBuzz(20);
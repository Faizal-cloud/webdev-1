const [, , operation, aStr, bStr] = process.argv;
const a = Number(aStr);
const b = Number(bStr);

if (!operation || isNaN(a) || isNaN(b)) {
  console.log('Usage: node calculator.js <add|sub|mul|div> <num1> <num2>');
  process.exit(1);
}

let result;

switch (operation) {
  case 'add':
    result = a + b;
    break;
  case 'sub':
    result = a - b;
    break;
  case 'mul':
    result = a * b;
    break;
  case 'div':
    if (b === 0) {
      console.log('Error: Division by zero');
      process.exit(1);
    }
    result = a / b;
    break;
  default:
    console.log(`Error: Invalid operation "${operation}"`);
    process.exit(1);
}

console.log(`Result: ${result}`);

const fahrenheit = parseFloat(prompt("Enter temperature in Fahrenheit:"));

const celsius = ((fahrenheit - 32) * 5 / 9).toFixed(1);

alert(`${fahrenheit}°F = ${celsius}°C`);
console.log(`${fahrenheit}°F = ${celsius}°C`);
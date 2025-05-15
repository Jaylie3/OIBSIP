document.getElementById('convertBtn').addEventListener('click', function() {
    const tempInput = document.getElementById('tempInput');
    const unitSelect = document.getElementById('unitSelect');
    const resultDiv = document.getElementById('result');

    const temp = parseFloat(tempInput.value);
    if (isNaN(temp)) {
        resultDiv.innerHTML = '<p class="error">Please enter a valid number.</p>';
        return;
    }

    const unit = unitSelect.value;
    let output = '';

    if (unit === 'Celsius') {
        const fahrenheit = (temp * 9/5) + 32;
        const kelvin = temp + 273.15;
        output = `<p>${fahrenheit.toFixed(2)} &deg;F</p><p>${kelvin.toFixed(2)} K</p>`;
    } else if (unit === 'Fahrenheit') {
        const celsius = (temp - 32) * 5/9;
        const kelvin = (temp - 32) * 5/9 + 273.15;
        output = `<p>${celsius.toFixed(2)} &deg;C</p><p>${kelvin.toFixed(2)} K</p>`;
    } else if (unit === 'Kelvin') {
        const celsius = temp - 273.15;
        const fahrenheit = (temp - 273.15) * 9/5 + 32;
        output = `<p>${celsius.toFixed(2)} &deg;C</p><p>${fahrenheit.toFixed(2)} &deg;F</p>`;
    }

    resultDiv.innerHTML = output;
});
document.addEventListener('DOMContentLoaded', () => {
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const result = document.getElementById('result');
    const bmiValue = document.getElementById('bmiValue');
    const category = document.getElementById('category');
    const message = document.getElementById('message');

    // Real-time input validation and preview
    [heightInput, weightInput].forEach(input => {
        input.addEventListener('input', () => {
            const height = parseFloat(heightInput.value);
            const weight = parseFloat(weightInput.value);
            if (height > 0 && weight > 0) {
                const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
                bmiValue.textContent = bmi;
                updateCategory(bmi);
                result.classList.remove('hidden');
            } else {
                result.classList.add('hidden');
            }
        });
    });

    calculateBtn.addEventListener('click', () => {
        const height = parseFloat(heightInput.value);
        const weight = parseFloat(weightInput.value);
        if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
            alert('Please enter valid height (cm) and weight (kg)');
            return;
        }
        const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
        bmiValue.textContent = bmi;
        updateCategory(bmi);
        result.classList.remove('hidden');
        resetBtn.classList.remove('hidden');
        result.scrollIntoView({ behavior: 'smooth' });
    });

    resetBtn.addEventListener('click', () => {
        heightInput.value = '';
        weightInput.value = '';
        result.classList.add('hidden');
        resetBtn.classList.add('hidden');
    });

    function updateCategory(bmi) {
        let cat, msg, colorClass;
        if (bmi < 18.5) {
            cat = 'Underweight';
            msg = 'Consider gaining some weight for better health.';
            colorClass = 'underweight';
        } else if (bmi < 25) {
            cat = 'Normal weight';
            msg = 'Great! You are in a healthy range.';
            colorClass = 'normal';
        } else if (bmi < 30) {
            cat = 'Overweight';
            msg = 'Time to focus on diet and exercise.';
            colorClass = 'overweight';
        } else {
            cat = 'Obese';
            msg = 'Consult a doctor for personalized advice.';
            colorClass = 'obese';
        }
        category.textContent = cat;
        message.textContent = msg;
        result.className = `result ${colorClass}`; // Dynamic color via CSS classes if extended
    }
});
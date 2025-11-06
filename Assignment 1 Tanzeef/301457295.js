function calculateInterest() {
    let currency = document.getElementById('currency').value;
    let initial = parseFloat(document.getElementById('Initial').value);
    let rate = parseFloat(document.getElementById('rate').value);
    let time = parseFloat(document.getElementById('time').value);

    if (isNaN(initial) || isNaN(rate) || isNaN(time) || initial <= 0 || rate <= 0 || time <= 0) {
        alert("Please fill in all fields correctly.");
        return;
    }

    let interest = (initial * rate * time) / 100;
    let finalBalance = initial + interest;

    document.getElementById('total-interest').textContent = `Total Interest: ${interest.toFixed(2)} ${currency}`;
    document.getElementById('final-balance').textContent = `Final Balance: ${finalBalance.toFixed(2)} ${currency}`; 

}
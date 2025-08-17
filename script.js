document.getElementById('convert').addEventListener('click', function(event)
   {
    event.preventDefault();
    const amtInput = document.getElementById('amt');
    const amount = amtInput.value.trim();
    const msg = document.getElementById('msg');
    const currency = document.querySelector('input[name="currency"]:checked').value;

    if (amount === '' || Number(amount) <= 0)
    {
        msg.innerHTML = 'Please enter a valid amount.';
        return;
    }

    let apiUrl = '';
    if (currency === 'USD')
    {
        apiUrl = 'https://api.exchangerate-api.com/v4/latest/USD';
    }  
    else
    if (currency === 'EUR')
    {
        apiUrl = 'https://api.exchangerate-api.com/v4/latest/EUR';
    } 
    else 
    if (currency === 'GBP')
    {
        apiUrl = 'https://api.exchangerate-api.com/v4/latest/GBP';
    }

    fetch(apiUrl)
        .then(res => res.json())
        .then(data =>
            {
            const rate = data['rates']['INR'];
            if (!rate)
            {
                msg.innerHTML = 'Conversion rate unavailable.';
                return;
            }
            const result = Number(amount) * rate;
            msg.innerHTML = `₹${result.toFixed(2)}`;
        })
        .catch(err => {
            msg.innerHTML = 'Conversion failed. Please try again.';
        });
});

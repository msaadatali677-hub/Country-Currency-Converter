const currencyList = [
"USD","PKR","EUR","GBP","AUD","CAD","JPY","CNY","INR","SAR",
"AED","QAR","KWD","BHD","OMR","CHF","NZD","SGD","HKD","TRY",
"RUB","ZAR","SEK","NOK","DKK","MYR","THB","IDR","PHP","KRW",
"BRL","MXN","EGP","NGN","BDT","LKR"
];

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

currencyList.forEach(currency => {
    let option1 = document.createElement("option");
    let option2 = document.createElement("option");

    option1.value = option2.value = currency;
    option1.text = option2.text = currency;

    fromCurrency.add(option1);
    toCurrency.add(option2);
});

fromCurrency.value = "USD";
toCurrency.value = "PKR";

async function convertCurrency() {

    const amount = document.getElementById("amount").value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if(amount === ""){
        alert("Please enter an amount");
        return;
    }

    try {

        const response = await fetch(
        `https://open.er-api.com/v6/latest/${from}`
        );

        const data = await response.json();

        const rate = data.rates[to];
        const result = (amount * rate).toFixed(2);

        document.getElementById("result").innerHTML =
        `${amount} ${from} = ${result} ${to}`;

    } catch(error) {

        document.getElementById("result").innerHTML =
        "Error fetching exchange rates.";

    }
}
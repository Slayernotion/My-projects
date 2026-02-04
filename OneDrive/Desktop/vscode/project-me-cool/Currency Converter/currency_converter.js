

// ...existing code...
const form  = document.getElementById("converter-form");
const amountInput = document.getElementById("Amount");
const selector = document.querySelectorAll("select");
const price   = document.getElementById("price");
const button_swap = document.getElementById("button-swap");
const convert_button = document.getElementById("convert");

button_swap.addEventListener("click",()=>{
 let temp = selector[0].value;
 selector[0].value = selector[1].value;
 selector[1].value = temp;
});

convert_button.addEventListener("click", Convert);

async function Convert(e){
 e && e.preventDefault();
 const amount = parseFloat(amountInput.value);
 if (isNaN(amount)){
   price.innerText = "Enter a valid amount";
   return;
 }
 const from = selector[0].textContent;
 const to = selector[1].textContent;

 const api_converter = "d1bba516913d47d2d66e0925";
 const url = `https://v6.exchangerate-api.com/v6/${api_converter}/latest/${from}`;
 try{
     const response  = await fetch(url);
     const data = await response.json();
     const rates = data.conversion_rates || {};
     const rateFrom = rates[from];
     const rateTo = rates[to];
     if (!rateFrom || !rateTo) {
       price.innerText = "Currency not supported";
       return;
     }
     const calculate = amount * (rateTo / from);
     price.innerText = `${amount} ${rateFrom} = ${calculate.toFixed(2)} ${rateTo}`;
 }
 catch(error){
     console.log("Error",error);
     price.innerText = "Conversion failed";
 }
}
// ...existing code...

  
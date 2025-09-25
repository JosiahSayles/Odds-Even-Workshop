function bankForm() {
  const form = document.createElement("form");
  form.innerHTML = `
    <label>
      Add a number to the bank
      <input name="bank" type= "number" />
    </label>
    <button type= "submit">Add number</button>
    <button type= "button" id= "sort-one"> Sort 1</button>
    <button type=  "button" id= "sort-all"> Sort All</button> `;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const value = Number(data.get("bank"));
    if (!isNaN(value)) {
      bank.push(value);
      render();
    }
  });

  form.querySelector("#sort-one").addEventListener("click", () => {
    if (bank.length > 0) {
      const num = bank.shift();
      if (num % 2 === 0) {
        evens.push(num);
      } else {
        odds.push(num);
      }
      render();
    }
  });

  form.querySelector("#sort-all").addEventListener("click", () => {
    while (bank.length > 0) {
      const num = bank.shift();
      if (num % 2 === 0) {
        evens.push(num);
      } else {
        odds.push(num);
      }
    }
    render();
  });

  return form;
}

const bank = [];
const odds = [];
const evens = [];

function bankInputs() {
  const bankInput = document.createElement("p");
  bankInput.textContent = bank.join(",");
  return bankInput;
}

function oddsInput() {
  const oddNums = document.createElement("p");
  oddNums.textContent = odds.join(",");
  return oddNums;
}

function evensInput() {
  const evenNums = document.createElement("p");
  evenNums.textContent = evens.join(",");
  return evenNums;
}

function render() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <h1> Odds and Evens</h1>
    <bankForm id="bank-form"></bankForm>
    <main>
         <h2 id= "bank-box">Bank
             <div id= "number-bank"></div>
         </h2>
         <h2 id= "odds-box">Odds
             <div id= "odds-bank"></div>
         </h2>
         <h2 id= "evens-box">Even 
             <div id= "evens-bank"></div>
         </h2>
    </main>
    `;
  app.querySelector("bankForm").replaceWith(bankForm());
  app.querySelector("#number-bank").replaceWith(bankInputs());
  app.querySelector("#odds-bank").replaceWith(oddsInput());
  app.querySelector("#evens-bank").replaceWith(evensInput());
}
render();

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const submit = document.getElementById("submit");
const lists = document.getElementById("lists");
const placeholder = document.querySelector('.placeholder');
updatePlaceholder();

//Formatting numbers in Indian style
const formatter = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits:2,
    maximumFractionDigits:2
})

submit.addEventListener("click",function(e){
    e.preventDefault();
    if(description.value === "" || amount.value ===""){
        window.alert("You need to enter the details");
    }
    else{
        const li = document.createElement("li");
        let amt = (amount.value < 0 ? '-₹' : '+₹') + formatter.format(Math.abs(amount.value));
        li.textContent = `${description.value} :  ${amt}`;
        li.dataset.amount = amount.value;
        li.dataset.type = amount.value >= 0? "income" : "expense";
        if(li.dataset.type === "income"){
            li.style.color = "green";
        }
        else{
            li.style.color = "red";
        }
        lists.appendChild(li);
        updateAmounts();
        const span = document.createElement("span");
        span.textContent = "\u0058";
        span.style.marginLeft = "10px";
        li.appendChild(span);
        updatePlaceholder();
        saveValue(lists,"data");
    }
    description.value = "";
    amount.value = "";
    saveValue(lists,"data");
});

let totalIncome = 0;
let totalExpense = 0;

lists.addEventListener("click", function(e){
    if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        updateAmounts();
    }
    saveValue(lists,"data");
    updatePlaceholder();
});

function updateAmounts(){
    let totalIncome = 0;
    let totalExpense = 0;

    document.querySelectorAll("#lists li").forEach(li => {
        const amount = Number(li.dataset.amount);
        const type = li.dataset.type;

        if(type === "income"){
            totalIncome += amount;
        }
        else{
            totalExpense += Math.abs(amount);
        }
    });

    income.innerHTML ='<i class="fa-solid fa-indian-rupee-sign"></i> ' + formatter.format(totalIncome);
    expense.innerHTML = '<i class="fa-solid fa-indian-rupee-sign"></i> ' + formatter.format(totalExpense);
    balance.innerHTML = ' <i class="fa-solid fa-indian-rupee-sign"></i> '+formatter.format((totalIncome - totalExpense));
    saveValue(balance,"balance");
    saveValue(income,"income");
    saveValue(expense,"expense");
}

//updating placeholder
function updatePlaceholder() {
  if (lists.children.length > 0) { // more than placeholder
    placeholder.style.display = 'none';
  } else {
    placeholder.style.display = 'flex';
  }
}


//Using localStorage to save and show data
function saveValue(element,key){
    localStorage.setItem(key,element.innerHTML);
}
const items = [
    [lists,"data"],
    [balance,"balance"],
    [income,"income"],
    [expense,"expense"]
]
items.forEach(([element,key]) => {
    showValue(element,key);
    updatePlaceholder();
});
function showValue(element,key){
    element.innerHTML = localStorage.getItem(key);
}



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

//Data visualization using pie chart
const x1values = [];
const x2values = [];
const y1values = [];
const y2values = [];
const barColors1 = [];
const barColors2 = [];

let myChart1 = new Chart('myChart1',{
    type:"pie",
    data: {
        labels: x1values,
        datasets: [{
            backgroundColor: barColors1,
            data : y1values
        }]
    },
    options: {
        title: {
            display: true,
            text: 'Expenses'
        }
    }
});
let myChart2 = new Chart('myChart2',{
    type:"pie",
    data: {
        labels: x2values,
        datasets: [{
            backgroundColor: barColors2,
            data : y2values
        }]
    },
    options: {
        title: {
            display: true,
            text: 'Income'
        }
    }
});

loadChartData();

function getRandomColor() {
  let letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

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
            x2values.push(description.value);
            y2values.push(Math.abs(amount.value));
            barColors2.push(getRandomColor());
            myChart2.update();
            saveChartData();
        }
        else{
            li.style.color = "red";
            x1values.push(description.value);
            y1values.push(Math.abs(amount.value));
            barColors1.push(getRandomColor());
            myChart1.update();
            saveChartData();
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
    x1values.length = 0;
    x2values.length = 0;
    y1values.length = 0;
    y2values.length = 0;

    document.querySelectorAll("#lists li").forEach(li => {
        const amount = Number(li.dataset.amount);
        const type = li.dataset.type;

        if(type === "income"){
            totalIncome += amount;
            x2values.push(li.textContent.split(':')[0]);
            y2values.push(Math.abs(amount));
        }
        else{
            totalExpense += Math.abs(amount);
            x1values.push(li.textContent.split(':')[0]);
            y1values.push(Math.abs(amount));
        }
    });

    income.innerHTML ='<i class="fa-solid fa-indian-rupee-sign"></i> ' + formatter.format(totalIncome);
    expense.innerHTML = '<i class="fa-solid fa-indian-rupee-sign"></i> ' + formatter.format(totalExpense);
    balance.innerHTML = ' <i class="fa-solid fa-indian-rupee-sign"></i> '+formatter.format((totalIncome - totalExpense));
    saveValue(balance,"balance");
    saveValue(income,"income");
    saveValue(expense,"expense");
    myChart1.update();
    myChart2.update();
    saveChartData();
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
    [expense,"expense"],
]
items.forEach(([element,key]) => {
    showValue(element,key);
    updatePlaceholder();
});
function showValue(element,key){
    element.innerHTML = localStorage.getItem(key);
}

//Using localStorage to save and show chart data
function saveChartData() {
  const chartData = {
    expenses: {
      labels: x1values,
      values: y1values,
      colors: barColors1
    },
    income: {
      labels: x2values,
      values: y2values,
      colors: barColors2
    }
  };
  localStorage.setItem("chartData", JSON.stringify(chartData));
}

function loadChartData() {
  const saved = localStorage.getItem("chartData");
  if (!saved) return; // nothing saved yet

  const chartData = JSON.parse(saved);
  if (chartData.expenses) {
    x1values.splice(0, x1values.length, ...(chartData.expenses.labels || []));
    y1values.splice(0, y1values.length, ...(chartData.expenses.values || []));
    barColors1.splice(0, barColors1.length, ...(chartData.expenses.colors || []));
  }
  if (chartData.income) {
    x2values.splice(0, x2values.length, ...(chartData.income.labels || []));
    y2values.splice(0, y2values.length, ...(chartData.income.values || []));
    barColors2.splice(0, barColors2.length, ...(chartData.income.colors || []));
  }

  // Refresh both charts
  myChart1.update();
  myChart2.update();
}





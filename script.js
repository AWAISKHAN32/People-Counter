let myLeads = [];
const inputEl = document.getElementById("input-el");
const btnEl = document.getElementById("input-btn");
let ulEl = document.getElementById("ul-el");
let delBtn = document.getElementById("del-btn");
let tabBtn = document.getElementById("tab-btn");
let leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage;
    render(myLeads)
}
console.log(leadsFromLocalStorage);


function render(leads) {
    let listItems = "";
    for (let i = 0; i < leads.length; i++) {
        listItems += `<li> <a href="${leads[i]}" target="_blank">${leads[i]}</a></li> `;
    }
    ulEl.innerHTML = listItems;
}
// Hard Coded Tab
// const tabs = [
//     { url: "www.mylinked.com" }
// ]
tabBtn.addEventListener("click", function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        myLeads.push(tabs[0].url);
        localStorage.setItem("myLeads", JSON.stringify(myLeads));
        render(myLeads);
        console.log(tabs[0].url)
    })
});

btnEl.addEventListener("click", function () {
    let inputVal = inputEl.value;
    if (inputVal.trim() !== "") {  // avoid empty input
        myLeads.push(inputVal);
        inputEl.value = "";
        localStorage.setItem("myLeads", JSON.stringify(myLeads));
        render(myLeads);
        console.log(localStorage.getItem("myLeads"));
    }
});

//double click listner
delBtn.addEventListener("click", function () {
    localStorage.clear();
    myLeads = [];
    // ulEl.innerHTML = "";
    render(myLeads);
});


// Initial render
// renderLeads();

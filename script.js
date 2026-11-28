let myLeads= []
let ulEl= document.getElementById("ul-el")
const inputV= document.getElementById("input-el")
const saveEl= document.getElementById("save-btn")
const deleteBtn= document.getElementById("delete-btn")
const tabBtn= document.getElementById("tab-btn")
let leadsFromLocalStorage= JSON.parse(localStorage.getItem("myLeads"))
const trash= document.getElementById("trash-icon")
const liEl= document.getElementById("li-el")

// console.log(deleteBtn)

// console.log(Boolean(leadsFromLocalStorage))

if(leadsFromLocalStorage){
    myLeads= leadsFromLocalStorage
    render(myLeads)
}

tabBtn.addEventListener("click", function(){
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
})

saveEl.addEventListener("click", function(){
    myLeads.push(inputV.value)
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
})

function render(leads){
    ulEl.innerHTML = ""
    for(let i=0; i<myLeads.length; i++){
        ulEl.innerHTML+= `
            <li id="li-el">
                <a href='${leads[i]}' target='_blank'>
                    ${leads[i]}
                </a>
                <img src="Trash.svg" alt="trash icon id="trash-icon" class="trash-img" data-index="${i}">
            </li>
    `
    }
    inputV.value=""
}

deleteBtn.addEventListener("dblclick", function(){
    localStorage.clear()
    myLeads=[]
    ulEl.innerHTML= ""
    render(myLeads)
    // console.log("d")
})

ulEl.addEventListener("click", function(event) {

    if (event.target.classList.contains("trash-img")) {
       
        const index = Number(event.target.dataset.index)

        myLeads.splice(index, 1)
        console.log(index)

        localStorage.setItem("myLeads", JSON.stringify(myLeads))

        render(myLeads)
    }
    console.log(myLeads)
    
})
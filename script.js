//dom stuff

const inputField = document.getElementById("username");
const saveButton = document.getElementById("save-btn");
const clearButton = document.getElementById("clear-btn");
const outputField = document.getElementById("display-name");

//set output on refresh if existing value for localStorage
if (localStorage.getItem('username') !== null){
outputField.innerHTML = localStorage.getItem('username');
}

//save button event listener
saveButton.addEventListener("click", saveFunction);
//save function
function saveFunction(){
    localStorage.setItem('username', inputField.value);
    outputField.innerHTML = localStorage.getItem('username');
}
//clear button event listener
clearButton.addEventListener("click", clearFunction);
//clear function
function clearFunction(){
    outputField.innerHTML = "Cleared";
    localStorage.clear();

}


const completeBtn = document.querySelectorAll(".completeBtn")
const deleteBtn = document.querySelectorAll(".deleteBtn")


completeBtn.forEach((btn)=>{
btn.onclick = function(){

const row = btn.parentElement.parentElement
row.querySelector(".status").innerText = "Completed"

}
})


deleteBtn.forEach((btn)=>{
btn.onclick = function(){
const row = btn.parentElement.parentElement
row.remove()
}
})


document.getElementById("logout").onclick = () =>{
window.location.href = "../admin/admin.html"
}
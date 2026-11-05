const box= document.querySelector(".box")
box.style.backgroundColor= "red"
const header= document.getElementById("color")
header.textContent = "Hello Mason"

let x=0

function rgb(){
    let r = Math.floor(Math.random() *256)
    let g = Math.floor(Math.random() *256)
    let b = Math.floor(Math.random() *256)
    box.style.backgroundColor =`rgb(${r},${g},${b})`
    header.textContent=`Clicked${x} rgb(${r},${g},${b})`
}
function inject(item){
    const container= document.querySelector(".container")
    container.insertAdjacentHTML()
}
const btn = document.getElementById("btn")
btn.addEventListener("click", function(){
    x++
    header.textContent = `Clicked ${x}`
})
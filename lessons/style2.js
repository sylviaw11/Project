function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card">
        <h2 class="card-header">${item.name}</h2>
        <img src="${item.img}" alt="" />
        <p>filler filler filler</p>
      </div> `,
  );
}

//reminder to add class to button

const buttons= document.querySelectorAll("button")
console.log(buttons) =>
buttons.forEach((button)=> button.addEventListener("click",function(event) {
    console.log(event.target.closest(".card").getAttribute("data-item"))
    //go ginf item in array
    //items[data-item]
})
)
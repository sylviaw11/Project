const pets = [
    {
        breed: "Pitbull Terrier",
        breedgroup: "Terrier",
        category: "Puppies",
        price: 693,
        img: "petstore/1.jpg"
    },
    {
        breed: "Chiweenie",
        breedgroup: "Mixes",
        category: "Puppies",
        price: 477,
        img: "petstore/2.jpg",
    },
    {
        breed: "Dachshund",
        breedgroup: "Hounds",
        category: "Puppies",
        price: 1204,
        img: "petstore/3.jpg"
    },
    {
        breed: "Basset Hounds",
        breedgroup: "Sporting",
        category: "Puppies",
        price: 1387,
        img: "petstore/4.jpg"
    },

    {
        breed: "British Longhaired",
        breedgroup: "Longhaired",
        category: "Kitties",
        price: 2368,
        img: "petstore/5.jpg"
    },
    {
        breed: "Minuet",
        breedgroup: "Shorthaired",
        category: "Kitties",
        price: 863,
        img: "petstore/6.jpg"

    },
    {
        breed: "Ragdoll",
        breedgroup: "Semi-Longhaired",
        category: "Kitties",
        price: 684,
        img: "petstore/7.jpg"
    },
    {
        breed: "Himalayan",
        breedgroup: "Longhaired",
        category: "Kitties",
        price: 1230,
        img: "petstore/8.jpg"
    },

    {
        breed: "Russian Dwawf Hamster",
        breedgroup: "Hamster",
        category: "Rodents",
        price: 35,
        img: "petstore/9.jpg"
    },
    {
        breed: "Continental",
        breedgroup: "Rabbit",
        category: "Rodents",
        price: 100,
        img: "petstore/10.jpg"
    },
    {
        breed: "Abyssinian Guinea Pig",
        breedgroup: "Guinea Pig",
        category: "Rodents",
        price: 45,
        img: "petstore/11.jpg"
    },
    {
        breed: "Silky Mouse",
        breedgroup: "Mice",
        category: "Rodents",
        price: 15,
        img: "petstore/12.jpg"
    },

    {
        breed: "Parakeet",
        breedgroup: "Budgie",
        category: "Birds",
        price: 275,
        img: "petstore/13.jpg"
    },
    {
        breed: "Amazon Parrot",
        breedgroup: "Parrot",
        category: "Birds",
        price: 1600,
        img: "petstore/14.jpg"
    },
    {
        breed: "Diamond Dove",
        breedgroup: "Dove",
        category: "Birds",
        price: 70,
        img: "petstore/15.jpg"
    },
    {
        breed: "Blue and Gold Macaw",
        breedgroup: "Parrot",
        category: "Birds",
        price: 4000,
        img: "petstore/16.jpg"
    }
]



// function findPet (breeds, targetBreeds){
//    return breeds.filter((breeds) => breeds.Category === targetBreeds);
// }

// console.log (findPet (pets, "Kitties"))

// const cart = []

// function calculateCost (cart) {
//     cart.push (object) 
// }

let category = "all"
function filterbyCat(category) {
    document.querySelectorAll(".card").forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        if (category === cardCat || category === "all") {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    })
}

document.getElementById("filterC").addEventListener("click", () => filterbyCat("Kittens"))
document.getElementById("filterD").addEventListener("click", () => filterbyCat("Puppies"))
document.getElementById("filterR").addEventListener("click", () => filterbyCat("Rodents"))
document.getElementById("filterB").addEventListener("click", () => filterbyCat("Birds"))
document.getElementById("filterA").addEventListener("click", () => filterbyCat("all"))



function inject(pet) {
    const container = document.querySelector(".container")
    container.insertAdjacentHTML(
        "beforeend",
        `<div class="card" data-attribute="${pet.breed}" data-catagory="${pet.Category}" data-price= "${pet.price}">
        <div class="card-content">
            <h2 class="card-title">𝜗${pet.breed}ৎ</h2>
            <img 
            class="card-img"
            src=${pet.img}
            alt="${pet.breed} Photo"
            />
            <p class="card-price">$${pet.price}</p>
      <button class="card-btn">Adopt Me!</button>
      <div>
      <div>`
    )
}
;
pets.forEach(pet => {
    inject(pet)
})
// reminder to add class to button
// Select all buttons with a specific class
const buttons = document.querySelectorAll(".card-btn");




buttons.forEach(button => {
    button.addEventListener("click", event => {
        const card = event.target.closest(".card");
        const itemId = card.getAttribute("data-attribute");
        showCartPopup(itemId);
    });
});
;
function showCartPopup(itemId) {
    const popup = document.getElementById("pop")
    console.log(`${itemId} added to cart.`);
    popup.style.display = "block"
}
function hideCartPopup() {
    document.getElementById("popclosebtn").style.display = "none";
}
document.getElementById("pop").addEventListener("click", hideCartPopup);

var obj = {};


// function togglePopup() {
//     document.getElementById("pop").classList.toggle("show")
// }
// const buttons = document.querySelectorAll(".card-btn");
// // function showCart()


// buttons.forEach(button => {
//     button.addEventListener("click", function (event) {
//         const card = event.target.closest(".card");
//         //go find item in array
//         //items[data-item]
//         const itemId = card.getAttribute("data-attribute");
//         addItemToCart = function showCartPopup(item) {
//     document.getElementById("cartPopup").style.display = "block";
//         }}
// )})

// const btn = document.getElementById("btn")
// btn.addEventListener("click", function () {
//     x++
//     header.textContent = `Clicked ${x}`
// })

// function hideCartPopup() {
//     document.getElementById("cartPopup").style.display = "none";
// }

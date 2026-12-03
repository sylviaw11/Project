const pets = [
    {
        Breed: "Pitbull Terrier",
        category: "Puppies",
        Breedgroup: "Terrier",
        Price: 693,
        img: "petstore/1.jpg"
    },
    {
        Breed: "Chiweenie",
        Category: "Puppies",
        Breedgroup: "Mixes",
        Price: 477,
        img: "petstore/2.jpg",
    },
    {
        Breed: "Dachshund",
        Category: "Puppies",
        Breedgroup: "Hounds",
        Price: 1204,
        img: "petstore/3.jpg"
    },
    {
        Breed: "Basset Hounds",
        Breedgroup: "Sporting",
        Category: "Puppies",
        Price: 1387,
        img: "petstore/4.jpg"
    },

    {
        Breed: "British Longhaired",
        Breedgroup: "Longhaired",
        Category: "Kitties",
        Price: 2368,
        img: "petstore/5.jpg"
    },
    {
        Breed: "Minuet",
        Breedgroup: "Shorthaired",
        Category: "Kitties",
        Price: 863,
        img: "petstore/6.jpg"

    },
    {
        Breed: "Ragdoll",
        Breedgroup: "Semi-Longhaired",
        Category: "Kitties",
        Price: 684,
        img: "petstore/7.jpg"
    },
    {
        Breed: "Himalayan",
        Breedgroup: "Longhaired",
        Category: "Kitties",
        Price: 1230,
        img: "petstore/8.jpg"
    },

    {
        Breed: "Russian Dwawf Hamster",
        Breedgroup: "Hamster",
        Category: "Rodents",
        Price: 35,
        img: "petstore/9.jpg"
    },
    {
        Breed: "Continental",
        Breedgroup: "Rabbit",
        Category: "Rodents",
        Price: 100,
        img: "petstore/10.jpg"
    },
    {
        Breed: "Abyssinian Guinea Pig",
        Breedgroup: "Guinea Pig",
        Category: "Rodents",
        Price: 45,
        img: "petstore/11.jpg"
    },
    {
        Breed: "Silky Mouse",
        Breedgroup: "Mice",
        Category: "Rodents",
        Price: 15,
        img: "petstore/12.jpg"
    },

    {
        Breed: "Parakeet",
        Breedgroup: "Budgie",
        Category: "Birds",
        Price: 275,
        img: "petstore/13.jpg"
    },
    {
        Breed: "Amazon Parrot",
        Breedgroup: "Parrot",
        Category: "Birds",
        Price: 1600,
        img: "petstore/14.jpg"
    },
    {
        Breed: "Diamond Dove",
        Breedgroup: "Dove",
        Category: "Birds",
        Price: 70,
        img: "petstore/15.jpg"
    },
    {
        Breed: "Blue and Gold Macaw",
        Breedgroup: "Parrot",
        Category: "Birds",
        Price: 4000,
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

function inject(pet) {
    const container = document.querySelector(".container")
    container.insertAdjacentHTML(
        "beforeend",
        `<div class="card" data-attribute="${pet.Breed}" data-catagory="${pet.Category}">
        <div class="card-content">
            <h2 class="card-title">𝜗${pet.Breed}ৎ</h2>
            <img 
            class="card-img"
            src=${pet.img}
            alt="${pet.Breed} Photo"
            />
            <p class="card-price">$${pet.Price}</p>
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

function showCartPopup(itemId) {
    const popup = document.getElementById("pop");
    console.log(`${itemId} added to cart.`);
    popup.style.display = "block"
}
function hideCartPopup() {
    const popup = document.getElementById("pop");
    popup.style.display = "none";
}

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

function filterbyCat(category) {
    document.querySelectorAll(".card").forEach((card) => {
        let cardCat = card.getAttribute("data-category")
        if (category === "all" || category === cardCat) {
            card.style.display = "";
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
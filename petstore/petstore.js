const pets = [
    {
        Breed: "Pitbull Terrier",
        category: "Puppies",
        Breedgroup: "Terrier",
        price: 693,
    },
    {
        Breed: "Chiweenie",
        Category: "Puppies",
        Breedgroup: "Mixes",
        Price: 477
    },
    {
        Breed: "Dachshund",
        Category: "Puppies",
        Breedgroup: "Hounds",
        Price: 1204
    },
    {
        Breed: "Basset Hounds",
        Breedgroup: "Sporting",
        Category: "Puppies",
        Price: 1387
    },

    {
        Breed: "British Longhaired",
        Breedgroup:"Longhaired",
        Category: "Kitties",
        Price: 2368
    },
    {
        Breed: "Minuet",
        Breedgroup: "Shorthaired",
        Category: "Kitties",
        Price: 863

    },
    {
        Breed: "Ragdoll",
        Breedgroup: "Semi-Longhaired",
        Category: "Kitties",
        Price: 684
    },
    {
        Breed: "Himalayan",
        Breedgroup: "Longhaired",
        Category: "Kitties",
        Price: 1230,
    },

    {
        Breed: "Russian Dwawf Hamster",
        Breedgroup: "Hamster",
        Category: "Rodents",
        Price: 35
    },
    {
        Breed: "Continental",
        Breedgroup: "Rabbit",
        Category: "Rodents",
        Price: 100
    },
    {
        Breed: "Abyssinian Guinea Pig",
        Breedgroup: "Guinea Pig",
        Category: "Rodents",
        Price: 45
    },
    {
        Breed: "Silky Mouse",
        Breedgroup: "Mice",
        Category: "Rodents",
        Price: 15
    },

    {
        Breed: "Parakeet",
        Breedgroup: "Budgie",
        Category: "Birds",
        Price: 275
    },
    {
        Breed: "Amazon Parrot",
        Breedgroup: "Parrot",
        Category: "Birds",
        Price: 1600
    },
    {
        Breed: "Diamond Dove",
        Breedgroup: "Dove",
        Category: "Birds",
        Price: 70
    },
    {
        Breed: "Blue and Gold Macaw",
        Breedgroup: "Parrot",
        Category: "Birds",
        Price: 4000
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

function inject(pets){
    const card= document.querySelector(".card")
    card.insertAdjacentHTML("afterend",
   `<div class="card">
            <h2 class="card-title">${pets-Breed}</h2>
            <img 
            class="card-img"
            src="petstore/${pets-Breed}.jpg"s
            alt="Chiweenie Photo"
            />
            <p class="card-price">$89.99</p>
      <button class="card-btn">Adopt Me!</button>`
    )
}

forEach(pets => {
    inject(pets[0])
});

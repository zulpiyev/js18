const product = {
    crazy: {
        name: "Crazy",
        price: 31000,
        amount: 0,
        image: "images/burger_1.png",
        get Summ() {
            return this.price * this.amount
        }
    },
    light: {
        name: "Light",
        price: 26000,
        amount: 0,
        image: "images/burger_2.png",
        get Summ() {
            return this.price * this.amount
        }
    },
    cheeseburger: {
        name: "Cheeseburger",
        price: 29000,
        amount: 0,
        image: "images/burger_3.png",
        get Summ() {
            return this.price * this.amount
        }
    },
    dburger: {
        name: "Dburger",
        price: 31000,
        amount: 0,
        image: "images/burger_4.png",
        get Summ() {
            return this.price * this.amount
        }
    },
}

const shops = document.querySelectorAll(".card__shop");


shops.forEach((btn) => {
    btn.addEventListener("click", () => {
        addCard(btn)
    })
});
function addCard(btn) {
    const parent = btn.closest(".card"),
        cardId = parent.getAttribute("id");
    product[cardId].amount++
}
console.log(product);


const img5 = document.querySelector(".header__img"),
    img1 = document.querySelector(".card__img1"),
    img2 = document.querySelector(".card__img2"),
    img3 = document.querySelector(".card__img3"),
    img4 = document.querySelector(".card__img4");

img1.addEventListener("click", () => {
    img5.src = img1.src
})


img2.addEventListener("click", () => {
    img5.src = img2.src
})


img3.addEventListener("click", () => {
  img5.src = img3.src
})


img4.addEventListener("click", () => {
    img5.src = img4.src
})

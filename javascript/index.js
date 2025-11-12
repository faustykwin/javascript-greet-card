// // 1️⃣ Use a for loop to print numbers 1–10
// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

// // 2️⃣ Use forEach to print your friends’ names
// let friends = ["Emma", "John", "Tola", "Peace"];
// friends.forEach(function (friend) {
//     console.log(friend);
// });

// // 3️⃣ Use map to square all numbers in [1, 2, 3, 4, 5]
// let numbers = [1, 2, 3, 4, 5];
// let squares = numbers.map(function (num) {
//     return num * num;
// });
// console.log(squares);

// // 4️⃣ Use filter to get all numbers greater than 50 from [10, 20, 60, 80]
// let nums = [10, 20, 60, 80];
// let greaterThan50 = nums.filter(function (num) {
//     return num > 50;
// });
// console.log(greaterThan50);

// // 5️⃣ Use reduce to calculate the total marks from [45, 67, 89, 100]
// let marks = [45, 67, 89, 100];
// let total = marks.reduce(function (sum, mark) {
//     return sum + mark;
// }, 0);
// console.log(total);

// // 6️⃣ Create an object called person with properties: firstName, lastName, and age
// let person = {
//     firstName: "Fāusty",
//     lastName: "Kwiñ",
//     age: 22
// };
// console.log("Person details:", person.firstName, person.lastName, person.age);

// // 7️⃣ Add a new property called hobby to the person object
// person.hobby = "Coding";
// console.log(person);

// // 8️⃣ Change the value of age
// person.age = 21;
// console.log(person);

// // 9️⃣ Delete the lastName property
// delete person.lastName;
// console.log(person);

// // 🔟 Create an object book with title, author, and year. Print the title and year
// let book = {
//     title: "The Code Chronicles",
//     author: "Fāusty Kwiñ 💜",
//     year: 2025
// };
// console.log(book.year);
// console.log(book.title);
// console.log(book.title);

const cardNumber = document.getElementById("cardNumber");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const cardContainer = document.getElementById("cardContainer");
const cardName = document.getElementById("cardName");

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function generateCards() {
    const count = Number(cardNumber.value);
    const name = cardName.value.trim();

    if (isNaN(count) || count <= 0) {
        alert("Please enter a valid number!");
        return;
    }

    if (name === "") {
        alert("Please enter a name!");
        return;
    }

    cardContainer.innerHTML = "";

    for (let i = 1; i <= count; i++) {
        const card = document.createElement("div");
        card.classList.add("card");
        card.style.backgroundColor = randomColor();
        card.textContent = `Hello ${name} ${i}`;
        card.style.animationDelay = `${i * 0.2}s`;
        cardContainer.appendChild(card);
    }
}

// 👇 Reset button clears everything
function clearButton() {
    cardContainer.innerHTML = "";
    cardNumber.value = "";
    cardName.value = "";
}

generateBtn.addEventListener("click", generateCards);
clearBtn.addEventListener("click", clearButton);

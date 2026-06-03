// let student = {
//     name: "Romi",
//     age: 14,
//     skills: ["HTML", "CSS", "JS"],
//     isGraduated: false
// };
// console.log(student.name);
// console.log(student.age);
// console.log(student.skills);

const title = document.querySelector("#main-title");
title.textContent = "Welcome to my Creative Space!";

title.style.color = "Yellow";
title.style.backgroundColor = "#14eb1b"

const button = document.querySelector ("#magic-btn");
button.addEventListener("click", () => {
    alert("Boom! Magic Happened!");
    button.style.transform = "scale(1.1)";
});


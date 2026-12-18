
// 1. Welcome Message
function welcomeMessage() {
    alert("Welcome to Riya's Portfolio!");
}

// 2. Change Background Color
function changeTheme() {
    document.body.classList.toggle("dark-mode");
}

// 3. Show Contact Message
function contactMessage() {
    alert("Thank you for visiting my portfolio!");
}

// 4. Display Current Year
document.getElementById("year").textContent =
    new Date().getFullYear();

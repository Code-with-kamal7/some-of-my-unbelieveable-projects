// This file contains the JavaScript code that handles the logic for displaying the birthday greeting.

document.addEventListener('DOMContentLoaded', function() {
    const wishes = [
        "Happy Birthday! May your day be filled with joy and laughter.",
        "Wishing you a day that's as special as you are!",
        "Happy Birthday! Here's to a year full of adventure and happiness.",
        "Cheers to you on your birthday! Enjoy your special day.",
        "May your birthday be the start of a year filled with good luck, good health, and much happiness."
    ];

    function getRandomWish() {
        const randomIndex = Math.floor(Math.random() * wishes.length);
        return wishes[randomIndex];
    }

    function displayBirthdayWish() {
        const wishElement = document.getElementById('birthday-wish');
        wishElement.textContent = getRandomWish();
    }

    displayBirthdayWish();
});
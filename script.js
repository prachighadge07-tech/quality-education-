function enroll(courseName) {
    alert("Welcome! You selected " + courseName);
}

function checkAnswer(correct) {
    let result = document.getElementById("result");

    if (correct) {
        result.innerHTML = "Correct Answer! Well Done! 🎉";
        result.style.color = "green";
    } else {
        result.innerHTML = "Wrong Answer. Try Again!";
        result.style.color = "red";
    }
}

document.getElementById("contactForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your message has been received.");
    this.reset();
});

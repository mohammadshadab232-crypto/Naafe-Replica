
// Get Started Button
function getStarted() {

    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });

}

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been received.");

    this.reset();

});

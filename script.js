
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
function updateAlerts() {

    document.getElementById("totalAlerts").innerText = "160";

    document.getElementById("criticalAlerts").innerText = "30";

    document.getElementById("mediumAlerts").innerText = "80";

    document.getElementById("lowAlerts").innerText = "50";

    alert("Demo security alerts updated!");
}
function searchEvents() {

    let input = document.getElementById("eventSearch").value.toLowerCase();

    let severity = document.getElementById("severityFilter").value;

    let rows = document.querySelectorAll(".events table tr");

    for (let i = 1; i < rows.length; i++) {

        let text = rows[i].innerText.toLowerCase();

        let severityCell = rows[i].querySelector("td:nth-child(3)");

        let severityText = severityCell.innerText.toLowerCase();

        let searchMatch = text.includes(input);

        let severityMatch = severity === "" || severityText === severity;

        rows[i].style.display = searchMatch && severityMatch ? "" : "none";
    }
}
const form = document.getElementById("reserveForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const category = document.getElementById("category").value;
    const bookTitle = document.getElementById("bookTitle").value.trim();
    const numBooks = Number(document.getElementById("numBooks").value);
    const pickupDate = document.getElementById("pickupDate").value;
    const loanLength = document.querySelector('input[name="loanLength"]:checked').value;

    if (category === "Reference" && loanLength !== "3") {
        showError("Reference books can only be borrowed for 3 days. Choose 3 days or a different category.");
        return;
    }

    const date = new Date(pickupDate + "T00:00");
    const niceDate = date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

    message.className = "success";
    message.innerHTML = "";

    const heading = document.createElement("p");
    heading.innerHTML = "<strong>Reserved!</strong>";

    const details = document.createElement("p");
    details.textContent = fullName + ", your " + numBooks + " " + category + " book(s) (" + bookTitle +
        ") will be ready at the front desk on " + niceDate + ". Loan length: " + loanLength + " days.";

    message.appendChild(heading);
    message.appendChild(details);
});

function showError(text) {
    message.className = "error";
    message.textContent = text;
}

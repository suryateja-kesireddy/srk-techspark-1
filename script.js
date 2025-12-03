function submitForm(event) {
    event.preventDefault(); // stop normal form submission

    const form = event.target;

    fetch(form.action, {
        method: "POST",
        body: new FormData(form)
    })
    .then(() => {
        window.location.href = "thanks.html";
    })
    .catch(() => {
        alert("Submission failed. Please try again.");
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("regForm");
    if (form) {
        form.addEventListener("submit", submitForm);
    }
});

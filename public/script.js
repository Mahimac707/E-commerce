// script.js

// Wait for DOM to load before running the script
document.addEventListener("DOMContentLoaded", () => {
    const togglePassword = document.querySelectorAll(".toggle-password");

    togglePassword.forEach(toggle => {
        toggle.addEventListener("click", function () {
            const input = this.previousElementSibling;
            if (input.type === "password") {
                input.type = "text";
                this.textContent = "🙈"; // change icon
            } else {
                input.type = "password";
                this.textContent = "👁️"; // change icon
            }
        });
    });
});

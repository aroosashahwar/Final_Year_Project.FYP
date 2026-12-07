document.addEventListener("DOMContentLoaded", function() {
    // Get the signup form
    const signupForm = document.getElementById("signupForm");

    // Get the signup button
    const signupButton = document.getElementById("signupButton");

    // Add event listener to the signup button
    signupButton.addEventListener("click", function(event) {
        // Prevent the default form submission behavior
        event.preventDefault();

        // Get the action URL based on which button was clicked
        const actionURL = this.id === "register" ? "/signup/student" : "/signup/teacher";

        // Set the action attribute of the form to the correct URL
        signupForm.setAttribute("action", actionURL);

        // Submit the form
        signupForm.submit();
    });
});


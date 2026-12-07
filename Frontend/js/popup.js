    const container = document.querySelector(".container");
    const popup = document.querySelector(".popup_box");
    const popupCloseIcon = document.querySelector(".popup_close_icon");
    const signupButton = document.querySelector(".signup .btn");
    const studentButton = document.querySelector(".studentBtn");
    const teacherButton = document.querySelector(".teacherBtn");

    // Event listener for signup button click
    signupButton.addEventListener("click", function() {
        popupBox(); 
    });

    // Event listener for student button click
studentButton.addEventListener("click", function() {
    window.location.href = "/signup/student"; // Redirect to student signup form
});

// Event listener for teacher button click
teacherButton.addEventListener("click", function() {
    window.location.href = "/signup/teacher"; // Redirect to teacher signup form
});

    // Event listener to close the popup when close icon is clicked
    popupCloseIcon.addEventListener("click", popupBox);

    // Event listener to close the popup when clicked outside the popup content
    popup.addEventListener("click", function(event) {
        if (event.target === popup) {
            popupBox();
        }
    });

    // Function to toggle the visibility of the popup
    function popupBox() {
        popup.classList.toggle("open");
    }

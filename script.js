function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let correctEmail = "playda@gmail.com";
    let correctPassword = "24210902";

    if (email === "" || password === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (email === correctEmail && password === correctPassword) {
        sessionStorage.setItem("loggedIn", "true");
        window.location.href = "homepage.html";
    } else {
        alert("Incorrect email or password.");
    }
}

// Function to open the logout confirmation modal
function openLogoutModal() {
    const modal = document.getElementById('logout-modal');
    modal.style.display = 'flex';  // Show the modal
}

// Function to close the logout confirmation modal
function closeLogoutModal() {
    const modal = document.getElementById('logout-modal');
    modal.style.display = 'none';  // Hide the modal
}

// Function to handle the logout process
function logout() {
    // Remove the "loggedIn" status from sessionStorage
    sessionStorage.removeItem('loggedIn');
    
    document.getElementById("logoutBtn").addEventListener("click", function() {
        alert("You have logged out!");
        window.location.href = "index.html"; // change this to your login page
    });
}
function logoutUser() {
    alert("You have been logged out!");
    // You can redirect to login page here:
    // window.location.href = "index.html";
}

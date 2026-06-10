// ======================
// SIGNUP
// ======================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(e){

        e.preventDefault();

        const username =
            document.getElementById("username").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const role =
            document.getElementById("role").value;

        const password =
            document.getElementById("password").value;

        const userData = {
            username,
            email,
            role,
            password
        };

        localStorage.setItem(
            "gymUser",
            JSON.stringify(userData)
        );

        alert("Account Created Successfully");

        window.location.href = "login.html";
    });

}


// ======================
// LOGIN
// ======================

const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const username =
            document.getElementById("loginUsername").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        const savedUser =
            JSON.parse(localStorage.getItem("gymUser"));

        if(!savedUser){
            alert("Please create an account first.");
            return;
        }

        if(
            username === savedUser.username &&
            password === savedUser.password
        ){

            localStorage.setItem(
                "loggedInUser",
                savedUser.username
            );

            localStorage.setItem(
                "role",
                savedUser.role
            );

            if(savedUser.role === "admin"){

                window.location.href =
                    "admin-dashboard.html";

            }else{

                window.location.href =
                    "user-dashboard.html";
            }

        }else{

            alert("Invalid Username or Password");
        }

    });

}


function togglePassword(fieldId, icon){

    const passwordField =
    document.getElementById(fieldId);

    if(passwordField.type === "password"){

        passwordField.type = "text";

        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");

    }else{

        passwordField.type = "password";

        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}
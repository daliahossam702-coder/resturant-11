// =====================================================
//                 USERS STORAGE HELPERS
// =====================================================

function getUsers() {
    const users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}


// =====================================================
//                       REGISTER
// =====================================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // ---- Get values ----

        const name = document.getElementById("name").value.trim();

        const email = document
            .getElementById("email")
            .value
            .trim()
            .toLowerCase();

        const password = document
            .getElementById("password")
            .value
            .trim();

        const confirmPassword = document
            .getElementById("confirmPassword")
            .value
            .trim();

        const terms = document.getElementById("terms").checked;


        // ---- Error elements ----

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const passwordError = document.getElementById("passwordError");
        const confirmPasswordError =
            document.getElementById("confirmPasswordError");
        const termsError = document.getElementById("termsError");
        const message = document.getElementById("registerMessage");


        // ---- Clear old messages ----

        nameError.textContent = "";
        emailError.textContent = "";
        passwordError.textContent = "";
        confirmPasswordError.textContent = "";
        termsError.textContent = "";
        message.textContent = "";


        let isValid = true;


        // ---- Name validation ----

        if (name.length < 3) {

            nameError.textContent =
                "Name must be at least 3 characters long";

            isValid = false;
        }


        // ---- Email validation ----

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {

            emailError.textContent =
                "Please enter a valid email";

            isValid = false;
        }


        // ---- Password validation ----

        if (password.length < 6) {

            passwordError.textContent =
                "Password must be at least 6 characters long";

            isValid = false;
        }


        // ---- Confirm password ----

        if (confirmPassword !== password) {

            confirmPasswordError.textContent =
                "Passwords do not match";

            isValid = false;
        }


        // ---- Terms ----

        if (!terms) {

            termsError.textContent =
                "You must accept the Terms";

            isValid = false;
        }


        // ---- Stop if validation failed ----

        if (!isValid) {
            return;
        }


        // ---- Get existing users ----

        const users = getUsers();


        // ---- Check if email already exists ----

        const emailExists = users.find(function (user) {

            return user.email.toLowerCase() === email;

        });


        if (emailExists) {

            emailError.textContent =
                "This email is already registered.";

            return;
        }


        // ---- Create new user ----

        const newUser = {

            id: Date.now(),

            name: name,

            email: email,

            password: password,

            createdAt: new Date().toISOString()

        };


        // ---- Save user ----

        users.push(newUser);

        saveUsers(users);


        // ---- Success message ----

        message.style.color = "#c9185b";

        message.textContent =
            "Account created successfully!";


        // ---- Reset form ----

        registerForm.reset();


        // ---- Go to Login ----

        setTimeout(function () {

            window.location.href = "login.html";

        }, 1500);

    });

}


// =====================================================
//                         LOGIN
// =====================================================

const loginform = document.getElementById("loginform");

if (loginform) {

    loginform.addEventListener("submit", function (event) {

        event.preventDefault();


        // ---- Get values ----

        const email = document
            .getElementById("loginEmail")
            .value
            .trim()
            .toLowerCase();

        const password = document
            .getElementById("loginPassword")
            .value
            .trim();

        const remmberme =
            document.getElementById("remember").checked;

        const message =
            document.getElementById("loginmessage");


        // ---- Get users ----

        const users = getUsers();


        // ---- Find matching user ----

        const user = users.find(function (user) {

            return user.email.toLowerCase() === email &&
                   user.password === password;

        });


        // ---- Wrong email or password ----

        if (!user) {

            message.style.color = "#c9185b";

            message.textContent =
                "Invalid email or password";

            return;
        }


        // ---- Logged in user ----

        const loggedinuser = {

            id: user.id,

            name: user.name,

            email: user.email

        };


        // ---- Save current user ----

        sessionStorage.setItem(
            "currentuser",
            JSON.stringify(loggedinuser)
        );


        // ---- Remember Me ----

        if (remmberme) {

            localStorage.setItem(
                "remmbereduser",
                JSON.stringify(loggedinuser)
            );

        } else {

            localStorage.removeItem("remmbereduser");

        }


        // ---- Success message ----

        message.style.color = "green";

        message.textContent =
            "Login successful!";


        // ---- Reset form ----

        loginform.reset();


        // ---- Redirect to Home ----

        setTimeout(function () {

            window.location.href = "index.html";

        }, 1500);

    });

}


// =====================================================
//                  REMEMBER ME
// =====================================================

function restoreremmbereduser() {

    const remembereduser =
        localStorage.getItem("remmbereduser");


    // No remembered user

    if (!remembereduser) {
        return;
    }


    // Convert String to Object

    const user = JSON.parse(remembereduser);


    const emailInput =
        document.getElementById("loginEmail");

    const rememberCheckbox =
        document.getElementById("remember");


    // Put email in input

    if (emailInput) {

        emailInput.value = user.email;

    }


    // Check Remember Me

    if (rememberCheckbox) {

        rememberCheckbox.checked = true;

    }

}


// =====================================================
//                    GET CURRENT USER
// =====================================================

function getcurrentuser() {

    const user =
        sessionStorage.getItem("currentuser");

    if (user) {

        return JSON.parse(user);

    }

    return null;
}


// =====================================================
//                         LOGOUT
// =====================================================

function logout() {

    // Remove current user

    sessionStorage.removeItem("currentuser");


    // Remove remembered user

    localStorage.removeItem("remmbereduser");


    // Go to Login

    window.location.href = "login.html";

}


// =====================================================
//                    PROTECT PAGES
// =====================================================

function protectpage() {

    const currentuser =
        sessionStorage.getItem("currentuser");


    if (currentuser) {
        return;
    }


    const remembereduser =
        localStorage.getItem("remmbereduser");


    if (remembereduser) {

        sessionStorage.setItem(
            "currentuser",
            remembereduser
        );

        return;
    }


    window.location.href = "login.html";

}


// =====================================================
//                 RESTORE REMEMBER ME
// =====================================================

restoreremmbereduser();
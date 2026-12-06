// JAVASCRIPT //


let button = document.getElementById("submit");
let userName = document.getElementById("userName");
let userPassword = document.getElementById("userPassword");
let userGender = document.getElementById("gender");

button.addEventListener("click" , function() {

    let errorMsg = document.getElementById("error");
    let succesfully = document.getElementById("succesfully");

    try{

        if (userName.value.trim() === "") {
            
            throw new Error("Username is required!");

        }

        if (userName.value.length <= 3) {
            
            throw new Error("Invalid Name!");

        }

        if (userPassword.value === "") {
            
            throw new Error("Password is required!");

        }

        if (userPassword.value.length <= 5) {
            
            throw new Error("Invalid Password!");

        }

        if (userGender.value === "") {
            
            throw new Error("Select Gender!");

        };

        let nameStored = localStorage.setItem("User Name:" , userName.value);
        let passwordStored = localStorage.setItem("User Password:" , userPassword.value);
        let genderStored = localStorage.setItem("User Gender:" , userGender.value);

        userName.value = "";
        userPassword.value = "";
        userGender.value = "";

        succesfully.innerHTML = "Signup is succesfully!";
        succesfully.style.color = "green";

    } catch(error) {

        errorMsg.innerHTML = error.message;
        errorMsg.style.color = "red";

    };
    
});
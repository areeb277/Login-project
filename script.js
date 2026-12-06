// JAVASCRIPT //


let button = document.getElementById("submit");
let userEmail = document.getElementById("userEmail");
let userPassword = document.getElementById("userPassword");


button.addEventListener("click" , function() {
    
    let errorMsg = document.getElementById("error");
    let succesfully = document.getElementById("succesfully");

    try{

    if (userEmail.value.trim() === "") {
        
        throw new Error("Email is required!")

    }

    if (!userEmail.checkValidity()) {
        
        throw new Error("Invalid Email!");

    }

    if (userPassword.value.trim() === "") {
        
        throw new Error("Password is required!");

    }

    if (userPassword.value.length <= 5) {
        
        throw new Error("Invalid Password!");

    };

    succesfully.innerHTML = "Form Submitted Succesfully!";
    succesfully.style.color = "green";


    } catch(error) {

        errorMsg.innerHTML = error.message;
        errorMsg.style.color = "red";

    };
    
    let emailStored = sessionStorage.setItem("User Email:" , userEmail.value);
    let passwordStored = sessionStorage.setItem("User Password:" , userPassword.value);

    userEmail.value = "";
    userPassword.value = "";

});
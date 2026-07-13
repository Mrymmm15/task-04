alert("javaScrip connected");
const popup=document.getElementById("popup");
const submitBtn=document.getElementById("submitBtn");
const showPassword=document.getElementById("showPassword");
const strength=document.getElementById("strength");
const form=document.getElementById("registrationForm");
const fullname=document.getElementById("fullname");
const email=document.getElementById("email");
const phone=document.getElementById("phone");
const password=document.getElementById("password");
const confirmPassword=document.getElementById("confirmPassword");
const terms=document.getElementById("terms");
const count=document.getElementById("count");
form.addEventListener("submit",function(e){
    e.preventDefault();
    validateForm();
});
function validateForm(){
    let isValid=true;
    const namePattern=/^[A-Za-z ]+$/;
    if(fullname.value.trim()===""){
        showError(fullname,"Full name is required");
        isValid=false;
    }
    else if(!namePattern.test(fullname.value.trim())){
        showError(fullname,"Enter valid name");
        isValid=false;
    }
    else{
        showSuccess(fullname);
    }
    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email.value.trim()===""){
        showError(email,"Email is required");
        isValid=false;
    }
    else if(!emailPattern.test(email.value.trim())){
        showError(email,"Enter valid email address");
        isValid=false;
    }
    else{
        showSuccess(email);
    }
    const phonePattern=/^03[0-9]{9}$/;
    if(phone.value.trim()===""){
        showError(phone,"phone number is required");
        isValid=false;
    }
    else if(!phonePattern.test(phone.value.trim())){
        showError(phone,"Enter valid phone number");
        isValid=false;
    }
    else{
        showSuccess(phone);
    }
    if(password.value.length<8){
        showError(password,"Password must be 8 characters");
        isValid=false;
    }
    else{
        showSuccess(password);
    }
    if(confirmPassword.value !== password.value){
        showError(confirmPassword,"Passwords do not match");
        isValid=false;
    }
    else{
        showSuccess(confirmPassword);
    }
    if(!terms.checked){
        alert("Please accept Terms & Conditions");
        isValid=false;
    }
    if(isValid){
        submitBtn.innerHTML="please wait...";
        submitBtn.disabled=true;
        setTimeout(function(){
            alert("Registration Successfuly");
            popup.style.display="flex";
            submitBtn.innerHTML="Register";
            submitBtn.disabled=false;
            form.reset();
        
        },1500);
 
    }
}
function showError(input,message){
    input.classList.add("invalid");
    input.classList.remove("success");
    input.nextElementSibling.innerText=message;
}
function showSuccess(input){
    input.classList.add("success");
    input.classList.remove("invalid");
    input.nextElementSibling.innerText="";
}
showPassword.addEventListener("change",function(){
    if(showPassword.checked){
        password.type="text";
        confirmPassword.type="text";
    }
    else{
        password.type="password";
        confirmPassword.type="password";
    }
});
password.addEventListener("keyup",function(){
    let pass = password.value;
    if(
        pass.match(/[A-Z]/)&&
        pass.match(/[a-z]/)&&
        pass.match(/[0-9]/)&&
        pass.match(/[!@#$%^&?*]/)
    ){
         strength.innerHTML="strong Password";
        strength.style.color="green";
    }
    else if(
        pass.match(/[A-Z]/)&&
         pass.match(/[0-9]/)
 ){
    strength.innerHTML="medium password";
        strength.style.color="orange";
 }
 else{
    strength.innerHTML="weak password";
        strength.style.color="red";
 }
 
});
fullname.addEventListener("input",function(){
    const namePattern=/^[A-Za-z ]+$/;
    if(fullname.value.trim()===""){
        showError(fullname,"Fullname is required");
    }
    else if(!namePattern.test(fullname.value.trim())){
        showError(fullname,"only letters are allowed");
    }
    else{
    showSuccess(fullname);
    }
});
email.addEventListener("input",function(){
    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email.value.trim()===""){
        showError(email,"email is required");
    }
    else if(!emailPattern.test(email.value.trim())){
        showError(email,"invalid email");
    }
    else{
        showSuccess(email);
    }
});
phone.addEventListener("input",function(){
    const phonePattern=/^03[0-9]{9}$/;
    if(phone.value.trim()===""){
        showError(phone,"phone no is required");
    }
    else if(!phonePattern.test(phone.value.trim())){
        showError(phone,"invalid phone no");
    }
    else{
        showSuccess(phone);
    }
});
confirmPassword.addEventListener("input",function(){
    if(confirmPassword.value!=password.value){
        showError(confirmPassword,"passwords do not match");
    }
    else{
        showSuccess(confirmPassword);
    }
});
password.addEventListener("input",function(){
    count.innerHTML=password.value.length+" Characters";
});
function closePopup(){
    popup.style.display="none";
}

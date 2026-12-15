let attempts = 3;
function login() {
let User = document.getElementById("Username").value ;
let Pass = document.getElementById("Password").value ;

if(User == "Aaron" && Pass == "Sample123") {
    document.getElementById("message").innerHTML = "Login successfully";
}

else {
    attempts --;

document.getElementById("message").innerHTML = "Invalid Credentials, Pls try Again" ;
document.getElementById("tries").innerHTML = "attempts left " + attempts;

if (attempts == 0){
    document.getElementById("btn").disabled = true;

}
}
}

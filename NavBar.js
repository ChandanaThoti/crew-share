document.addEventListener("DOMContentLoaded", () => {
            var user = localStorage.getItem("user");
        if (user) {
            var parsedUser=JSON.parse(localStorage.getItem(user))
            if(parsedUser && parsedUser.Email){
            document.getElementById("username").innerHTML = `${parsedUser.UserName}`;
            }
        }
                });

        function logOut(){
            localStorage.removeItem('user'); 
            window.location="Login.html"; }
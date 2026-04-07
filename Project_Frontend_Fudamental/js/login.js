(function createAdmin() {
    let listUser = JSON.parse(localStorage.getItem("users")) || [];
    let hasAdmin = listUser.find(user => user.role === "ADMIN");

    if (!hasAdmin) {
        let admin = {
            id: 1,
            surname: "Quản",
            name: "Trị Viên",
            email: "admin@gmail.com",
            password: "12345678", 
            role: "ADMIN",
            status: "ACTIVE"
        };
        listUser.push(admin);
        localStorage.setItem("users", JSON.stringify(listUser));
    }
})();
function addCategories(e){
    e.preventDefault();
    let allcagory=document.querySelectorAll(".error")
    for(let i=0;i<allcagory.length;i++){
        allcagory[i].innerText=""
    }
    let allinput = document.querySelectorAll("input")
    for(let i=0;i<allinput.length;i++){
        allinput[i].classList.remove("rim")
    }
    let categoryEmail=document.getElementById("email").value
    let categoryPasswork=document.getElementById("password").value
    let valid=true
    if(categoryEmail==""){
        document.getElementById("error-email").innerText="Email không được để trống"
        document.getElementById("email").classList.add("rim")
        valid=false
    }
    if(categoryPasswork==""){
        document.getElementById("error-password").innerText="Mật khẩu không được để trống"
        document.getElementById("password").classList.add("rim")
        valid=false
    }
    if(valid==true){

        let listUser = JSON.parse(localStorage.getItem("users")) || [];
        let userFound= listUser.find(user => 
            user.email === categoryEmail && user.password === categoryPasswork
        );
        if (userFound) {
            if (userFound.status === "INACTIVE") {
                document.getElementById("error-email").innerText = "Tài khoản này đã bị khóa!";
                return;
            }

            localStorage.setItem("currentUser", JSON.stringify(userFound));

            if (userFound.role === "ADMIN") {
                window.location.href = "../pages/dashboard.html";
            } else {
                window.location.href = "../pages/category-manager.html"; 
            }
        } else {
            document.getElementById("error-email").innerText = "Email hoặc mật khẩu không đúng!";
        }
    }
}
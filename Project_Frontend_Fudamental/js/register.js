function addCategory(e){
    e.preventDefault();
    let allcagory=document.querySelectorAll(".error")
    for(let i=0;i<allcagory.length;i++){
        allcagory[i].innerText=""
    }
    let allinput = document.querySelectorAll("input")
    for(let i=0;i<allinput.length;i++){
        allinput[i].classList.remove("rim")
    }
    let categorySurName=document.getElementById("categorysurname").value;
    let categoryName=document.getElementById("categoryname").value;
    let categoryEmail=document.getElementById("categoryemail").value;
    let categoryPassword=document.getElementById("categorypassword").value;
    let categoryConfirm=document.getElementById("categoryconfirm").value;
    let Agree=document.getElementById("check").checked;
    let valid=true;
    if(categorySurName==""){
        document.getElementById("error-surname").innerText="Họ và tên đệm không được để trống"
        document.getElementById("categorysurname").classList.add("rim")
    }
    if(categoryName==""){
        document.getElementById("error-name").innerText="Tên không được để trống"
        document.getElementById("categoryname").classList.add("rim")
        valid=false
    }
    let sampleemail=/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if(categoryEmail==""){
        document.getElementById("error-email").innerText="Email không được để trống"
        document.getElementById("categoryemail").classList.add("rim")
        valid=false
    }else if(!sampleemail.test(categoryEmail)){
        document.getElementById("error-email").innerText="Email phải đúng định dạng"
        document.getElementById("categoryemail").classList.add("rim")
         valid=false
    }
    if(categoryPassword==""){
        document.getElementById("error-password").innerText="Mật khẩu không được để trống"
        document.getElementById("categorypassword").classList.add("rim")
        valid=false
    }else if(categoryPassword.length<8){
        document.getElementById("error-password").innerText="Mật khẩu phải từ 8 kí tự"
        document.getElementById("categorypassword").classList.add("rim")
        valid=false
    }
    if(categoryConfirm==""){
        document.getElementById("error-confrim").innerText="Mật khẩu không được để trống"
        document.getElementById("categoryconfirm").classList.add("rim")
        valid=false
    }else if(categoryConfirm!==categoryPassword){
        document.getElementById("error-confrim").innerText = "Mật khẩu không hợp lệ"
        document.getElementById("categoryconfirm").classList.add("rim")
        valid=false
    }
    if(Agree==false){
        document.getElementById("error-check").innerText = "Bạn chưa đông ý điều khoản"
        document.getElementById("check").classList.add("rim")
        valid=false
    }
    if(valid==true){
        let newUser = {
            id: Date.now(), 
            surname: categorySurName,
            name: categoryName,
            email: categoryEmail,
            password: categoryPassword,
            role: "USER",
            status: "ACTIVE"
        };
        let listUser = JSON.parse(localStorage.getItem("users")) || [];
        let checkEmail = listUser.find(user => user.email === categoryEmail);
        if (checkEmail) {
            document.getElementById("error-email").innerText = "Email này đã được đăng ký!";
            document.getElementById("categoryemail").classList.add("rim");
            return; 
        }
        listUser.push(newUser);
        localStorage.setItem("users", JSON.stringify(listUser));
        console.log("Bạn đã đăng ký thành công")
        setTimeout(() => {
            window.location.href = "../pages/login.html"; 
        }, 1000);
    }
}
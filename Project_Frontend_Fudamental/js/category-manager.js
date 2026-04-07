const allHearts = document.querySelectorAll(".heart");
for (let i = 0; i < allHearts.length; i++) {
    allHearts[i].addEventListener("click", (e) => {
        const currentIcon = e.currentTarget; 
        if (currentIcon.getAttribute("src").includes("../assets/icons/Like.png")) {
            currentIcon.src = "../assets/icons/Like2.png";
        } else {
            currentIcon.src = "../assets/icons/Like.png";
        }
    });
}
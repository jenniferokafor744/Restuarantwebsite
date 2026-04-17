function  toggleTheme() {
    let body = document.body;
    let btn = document.getElementById("theme-btn");

   if(body.classList.contains("dark-mode")) {
    body.classList.remove("dark-mode");
    btn.textContent = " Dark Mode";

} else {
    body.classList.add ("dark-mode");
    btn.textContent = " Light Mode";
   };
}

let slides = document.querySelectorAll(".slide") ;
let currentIndex = 0;
let dotsContainer = document.getElementById("dots");

for (let i = 0; i < slides.length; i++) {
    let dot = document.createElement("div");
    dot.classList.add("dot");

    dot.setAttribute("data-index", i,);
    dot.addEventListener("click", function() {
        let index = parseInt(this.getAttribute("data-index"));
        goToSlide(index);
    });

    dotsContainer.appendChild(dot);
}

function goToSlide(index) {
    slides[currentIndex].classList.remove("active");
    currentIndex = index;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }
    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }
    slides[currentIndex].classList.add("active");

    updateDots();
}

function changeSlide(direction) {
    goToSlide(currentIndex + direction);

}

function updateDots() {
    let allDots = document.querySelectorAll(".dot");
    for (let i = 0; i < allDots.length; i++) {
        allDots[i].classList.remove("active-dot");
    }
    if (allDots[currentIndex]) {
        allDots[currentIndex].classList.add("active-dot");
    }
}


setInterval(function() {
    changeSlide(1);
}, 4000);

updateDots();



const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  menu.classList.toggle("active");
});

const menuItems = document.querySelectorAll(".mega-left li");
const submenus = document.querySelectorAll(".submenu");
const megaMenu = document.querySelector(".mega-menu");

let timeout;

menuItems.forEach(item => {
  item.addEventListener("mouseenter", () => {
    const target = item.dataset.menu;

    submenus.forEach(sub => {
      sub.classList.remove("active");

      if(sub.dataset.content === target){
        sub.classList.add("active");
      }
    });
  });
});

megaMenu.addEventListener("mouseleave", () => {
  timeout = setTimeout(() => {
    submenus.forEach(sub => sub.classList.remove("active"));
  }, 150);
});

megaMenu.addEventListener("mouseenter", () => {
  clearTimeout(timeout);
});


const horizontal = document.querySelector(".horizontal");
const panels = document.querySelectorAll(".panel");

let currentIndex = 0;
let isAnimating = false;
let autoSlideTimer;

function isMobile(){
  return window.innerWidth <= 768;
}


function goToSlide(index){

  if(isMobile()) return;

  if(index < 0 || index >= panels.length) return;
  if(isAnimating) return;

  isAnimating = true;

  const currentPanel = panels[currentIndex];
  const nextPanel = panels[index];

  const currentContent = currentPanel.querySelector(".content");
  const nextContent = nextPanel.querySelector(".content");


  if(currentContent){
    currentContent.style.transform = "translate(-60px,-50%)";
    currentContent.style.opacity = "0";
  }

  setTimeout(() => {

    horizontal.style.transform =
      `translateX(-${index * window.innerWidth}px)`;

    if(nextContent){
      nextContent.style.transition = "none";
      nextContent.style.transform = "translate(60px,-50%)";
      nextContent.style.opacity = "0";
    }

    setTimeout(() => {

      if(nextContent){
        nextContent.style.transition = "all 0.8s ease";
        nextContent.style.transform = "translate(0,-50%)";
        nextContent.style.opacity = "1";
      }

      currentIndex = index;
      isAnimating = false;

      resetAutoSlide();

    },100);

  },300);
}

let scrollLocked = false;
let scrollTimeout;

window.addEventListener("wheel", (e) => {

  if(isMobile()) return;
  if(isAnimating) return;
  if(scrollLocked) return;

  if(Math.abs(e.deltaY) < 30) return;

  scrollLocked = true;

  if(e.deltaY > 0){
    goToSlide(currentIndex + 1);
  } else {
    goToSlide(currentIndex - 1);
  }

  scrollTimeout = setTimeout(() => {
    scrollLocked = false;
  }, 900);

});

window.addEventListener("wheel", (e) => {
  if(!isMobile()){
    e.preventDefault();
  }
}, { passive:false });


function startAutoSlide(){

  if(isMobile()) return;

  autoSlideTimer = setInterval(() => {

    let next = currentIndex + 1;
    if(next >= panels.length) return;

    goToSlide(next);

  },5000);
}

function resetAutoSlide(){
  clearInterval(autoSlideTimer);
  startAutoSlide();
}

startAutoSlide();

window.addEventListener("resize", () => {

  if(isMobile()){
    horizontal.style.transform = "none";
    return;
  }

  horizontal.style.transform =
    `translateX(-${currentIndex * window.innerWidth}px)`;

});
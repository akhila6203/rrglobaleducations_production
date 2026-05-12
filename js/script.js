/* =========================
   MOBILE MENU
========================= */

function mobileMenu(){

  const menuBtn =
    document.querySelector(".menu-btn");

  const navbar =
    document.querySelector(".navbar");

  const closeBtn =
    document.querySelector(".close-btn");

  if(menuBtn){

    menuBtn.addEventListener("click", ()=>{

      navbar.classList.add("active");

    });

  }

  if(closeBtn){

    closeBtn.addEventListener("click", ()=>{

      navbar.classList.remove("active");

    });

  }

}

/* =========================
   ACTIVE MENU
========================= */

function activeMenu(){

  const currentLocation =
    window.location.pathname;

  const navLinks =
    document.querySelectorAll(".navbar a");

  navLinks.forEach((link)=>{

    const linkPath =
      new URL(link.href).pathname;

    if(linkPath === currentLocation){

      link.classList.add("active");

    }

  });

}

/* =========================
   HOME PAGE SLIDER
========================= */

document.addEventListener(
  "DOMContentLoaded",
  ()=>{

    const slides =
      document.querySelectorAll(".slide");

    // IF SLIDER NOT FOUND

    if(slides.length === 0) return;

    const next =
      document.querySelector(".next");

    const prev =
      document.querySelector(".prev");

    let index = 0;

    // SHOW SLIDE

    function showSlide(i){

      slides.forEach((slide)=>{

        slide.classList.remove("active");

      });

      slides[i].classList.add("active");

    }

    // NEXT

    next.addEventListener("click", ()=>{

      index++;

      if(index >= slides.length){

        index = 0;

      }

      showSlide(index);

    });

    // PREVIOUS

    prev.addEventListener("click", ()=>{

      index--;

      if(index < 0){

        index = slides.length - 1;

      }

      showSlide(index);

    });

    // AUTO SLIDER

    setInterval(()=>{

      index++;

      if(index >= slides.length){

        index = 0;

      }

      showSlide(index);

    },4000);

  }
);



/* LOAD COMPONENTS */

async function loadComponent(id, file){

  const response = await fetch(file);

  const data = await response.text();

  document.getElementById(id).innerHTML = data;

  if(id === "header"){

    mobileMenu();

    activeMenu();

    mobileDropdown();

  }

}

/* LOAD HEADER */

loadComponent(
  "header",
  "../components/header.html"
);

/* LOAD FOOTER */

loadComponent(
  "footer",
  "../components/footer.html"
);

/*  MOBILE MENU */

function mobileMenu(){

  const menuBtn =
    document.querySelector(".menu-btn");

  const navbar =
    document.querySelector(".navbar");

  const closeBtn =
    document.querySelector(".close-btn");

  menuBtn.addEventListener("click", ()=>{

    navbar.classList.add("active");

  });

  closeBtn.addEventListener("click", ()=>{

    navbar.classList.remove("active");

  });

}

/*   ACTIVE MENU */

function activeMenu(){

  const currentPage =
    window.location.pathname.split("/").pop();

  const navLinks =
    document.querySelectorAll(".navbar a");

  navLinks.forEach((link)=>{

    const linkPage =
      link.getAttribute("href").split("/").pop();

    if(currentPage === linkPage){

      link.classList.add("active");

    }

  });

}


  //  MOBILE DROPDOWN

  function mobileDropdown(){

  const dropdowns =
    document.querySelectorAll(".dropdown");

  dropdowns.forEach((dropdown)=>{

    const toggle =
      dropdown.querySelector(".dropdown-toggle");

    toggle.addEventListener("click", ()=>{

      if(window.innerWidth <= 991){

        dropdown.classList.toggle("active");

      }

    });

  });

}



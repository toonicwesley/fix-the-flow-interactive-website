/*navigatieknop(kruisje in de hamburgermenu) aanroepen hamburgermenu(hamburgermenu svg) aanroepen en de css dropdownnav class aanroepen*/
const navbtn = document.querySelector(".navbtn");
const menubtn = document.querySelector(".hamburgmenu");
const deNav = document.querySelector(".dropdownnav")

// hamburgermenu click event toevoegen
menubtn.addEventListener("click", openMenu);

//class toevoegen om menu te openen
function openMenu() {
  deNav.classList.add("toonMenu")
}

//click event toevoegen op het kruisje in de hamburger menu
navbtn.addEventListener("click", closeMenu);

//class weghalen van de hamburgermenu/dropdown
function closeMenu() {
  deNav.classList.remove("toonMenu");
}

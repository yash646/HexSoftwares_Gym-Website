const menuBtn = document.getElementById("menuBtn");

const menu = document.getElementById("menu");

/* Menu Toggle */

menuBtn.addEventListener("click", function(e){

  e.stopPropagation();

  menu.classList.toggle("active");

});

/* Close Menu */

document.addEventListener("click", function(e){

  if(
    !menu.contains(e.target) &&
    !menuBtn.contains(e.target)
  ){

    menu.classList.remove("active");

  }

});

/* Menu Links */

const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(function(link){

  link.addEventListener("click", function(){

    menu.classList.remove("active");

  });

});

/* Plan Buttons Working */

const planButtons =
  document.querySelectorAll(".plan-btn");

planButtons.forEach(function(button){

  button.addEventListener("click", function(){

    alert("Membership Plan Selected Successfully");

  });

});

/* Contact Button */

const contactBtn =
  document.getElementById("contactBtn");

contactBtn.addEventListener("click", function(){

  alert("Message Sent Successfully");

});

/* JOIN NOW BUTTON FIXED */

const joinBtn =
  document.querySelector(".hero-text button");

joinBtn.addEventListener("click", function(){

  alert("Welcome To FitZone Gym");

  document
    .getElementById("plans")
    .scrollIntoView({
      behavior:"smooth"
    });

});
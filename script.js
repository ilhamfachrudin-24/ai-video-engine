/*
AI Video Engine v2.0
JavaScript Interaction
*/


// Mobile Menu Toggle

const menuButton = document.querySelector(".menu-btn");

const nav = document.querySelector("nav");


if(menuButton){

menuButton.addEventListener("click",()=>{

nav.classList.toggle("active");

});

}




// Close mobile menu when clicking link

const navLinks = document.querySelectorAll("nav a");


navLinks.forEach(link=>{


link.addEventListener("click",()=>{


if(nav){

nav.classList.remove("active");

}


});


});






// Scroll Animation

const observer = new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";


}


});


},


{

threshold:0.15

}



);






const animatedElements = document.querySelectorAll(

".feature-card, .stat-card, .price-card, .step, .faq-item, .showcase"

);





animatedElements.forEach(element=>{


element.style.opacity="0";

element.style.transform="translateY(40px)";

element.style.transition="all .7s ease";


observer.observe(element);


});






// Dynamic Year Footer


const yearElement = document.querySelector(".copyright");


if(yearElement){


const year = new Date().getFullYear();


yearElement.innerHTML =

"© " + year + " AI Video Engine. All rights reserved.";


}






// Smooth Button Hover Effect


const buttons = document.querySelectorAll(

".primary-btn, .secondary-btn"

);



buttons.forEach(button=>{


button.addEventListener("mouseenter",()=>{


button.style.transform="translateY(-3px)";


});





button.addEventListener("mouseleave",()=>{


button.style.transform="translateY(0)";


});


});






console.log(

"AI Video Engine v2.0 Loaded Successfully 🚀"

);

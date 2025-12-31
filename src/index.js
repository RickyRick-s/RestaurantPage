import loadHome from "./home.js";
import loadAbout from "./about.js";
import loadMenu from "./menu.js";
import "./styles.css";

function transitionTo(loadFn) {
    const content = document.getElementById('content');


    content.classList.remove('fade-in');
    void content.offsetWidth;
    content.classList.add('fade-out');


    setTimeout(() => {
        
        loadFn();

      
        content.classList.remove('fade-out');
        content.classList.add('fade-in');
    }, 400); 
}

function setActiveButton(activeBtn) {
    document
      .querySelectorAll('header button')
      .forEach(btn => btn.classList.remove('active'));

    activeBtn.classList.add('active');
}


document.addEventListener("DOMContentLoaded", ()=>{
    const homeButton = document.getElementById("home-btn");
    const menuButton = document.getElementById("menu-btn");
    const aboutButton = document.getElementById("about-btn");
    const content = document.getElementById("content");
    
  
    loadHome();
    void content.offsetWidth;
    content.classList.add('fade-in');


    homeButton.addEventListener("click", ()=> {
        setActiveButton(homeButton);
        transitionTo(loadHome);
    })

    aboutButton.addEventListener("click", ()=> {
        setActiveButton(aboutButton);
        transitionTo(loadAbout);
    })

    menuButton.addEventListener("click", ()=> {
        setActiveButton(menuButton);
        transitionTo(loadMenu)
    });

});
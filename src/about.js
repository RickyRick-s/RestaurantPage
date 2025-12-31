export default function loadAbout(){

    const content = document.getElementById('content');
    content.innerHTML = '';

    const aboutContent = document.createElement('div');
    aboutContent.classList.add('about-content');

    const aboutContainer = document.createElement('div');
    aboutContainer.classList.add('about-container');

    const about = document.createElement('p');
    about.textContent = `Xibalba Grill is more than a restaurant — it is a descent.

Inspired by Xibalbá, the Mayan underworld, our kitchen explores the space between fire, ritual, and flavor. Every dish is crafted as an offering: slow-cooked meats, deep spices, and bold combinations that honor tradition while embracing the present.

We believe food should be intense, memorable, and unapologetic. That’s why we cook over open flames, respect ancestral techniques, and push flavors just far enough to surprise you. Smoke, heat, and balance are at the heart of everything we serve.

Xibalba Grill was created for those who seek more than a meal. It is a place where darkness meets warmth, where neon lights cut through shadow, and where every bite tells a story of fire, earth, and time.

Come hungry. Leave marked.`;
;

    const icon = document.createElement('img');
    icon.src = 'https://cdn-icons-png.flaticon.com/512/5596/5596685.png'


    aboutContent.appendChild(aboutContainer);
    aboutContainer.appendChild(about);
    aboutContainer.appendChild(icon);
    content.appendChild(aboutContent);

}
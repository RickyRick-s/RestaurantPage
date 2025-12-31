export default function loadHome() {
    const content = document.getElementById('content');
    content.innerHTML = '';
    
    const homeDiv = document.createElement('div');
    homeDiv.classList.add('home-content');
    
    const headingContainer = document.createElement('h1');
    headingContainer.classList.add('heading-container');

    const title = document.createElement('h1');
    title.textContent = 'Xibalba Grill';
    
    const homeTextContainer = document.createElement('div');
    homeTextContainer.classList.add('home-text-container');
    
    const description = document.createElement('p');
    description.textContent = 'Feast like a God. Die like a legend.';

    const iconContainer = document.createElement('div');
    iconContainer.classList.add('icon-container');

    const icon = document.createElement('img');
    icon.src = 'https://cdn-icons-png.flaticon.com/512/5596/5596685.png'

    const AdressContainer = document.createElement('div');
    AdressContainer.classList.add('address-container');

    const address = document.createElement('p');
    address.textContent = '322 Cempasúchil Alley San Diego, CA 92101';

    headingContainer.appendChild(title);
    homeDiv.appendChild(headingContainer);
    iconContainer.appendChild(icon);
    homeDiv.appendChild(iconContainer);
    homeDiv.appendChild(homeTextContainer);
    homeTextContainer.appendChild(description);
    AdressContainer.appendChild(address);
    homeDiv.appendChild(AdressContainer);
    
    content.appendChild(homeDiv);
}
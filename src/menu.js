import dishOne from './img/first.png'
import dishTwo from './img/second.jpg'
import dishThree from './img/third.jpg'
import dishFour from './img/fourth.jpg'
import dishFive from './img/fifth.jpg'
import dishSix from './img/sixth.jpg'

export default function loadMenu() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const title = document.createElement('h1');
    title.textContent = 'OUR MENU';

    const menuWrapper = document.createElement('div');
    menuWrapper.classList.add('menu-wrapper');

    const menuContent = document.createElement('div');
    menuContent.classList.add('menu-content');

    const itemContent = document.createElement('div');
    const itemContenttwo = document.createElement('div');
    const itemContentthree = document.createElement('div');
    const itemContentfour = document.createElement('div');
    const itemContentfive = document.createElement('div'); 
    const itemContentsix = document.createElement('div');

    const first = document.createElement('img');
    first.src = dishOne;
    const second = document.createElement('img');
    second.src = dishTwo;
    const third = document.createElement('img');
    third.src = dishThree;
    const fourth = document.createElement('img');
    fourth.src = dishFour;
    const fifth = document.createElement('img');
    fifth.src = dishFive;
    const sixth = document.createElement('img');
    sixth.src = dishSix;

    itemContent.classList.add('menu-item');
    itemContenttwo.classList.add('menu-item');
    itemContentthree.classList.add('menu-item');
    itemContentfour.classList.add('menu-item');
    itemContentfive.classList.add('menu-item');
    itemContentsix.classList.add('menu-item');

const overlay1 = document.createElement('div');
overlay1.classList.add('menu-overlay');
overlay1.innerHTML = `
  <h3>Sacrifice of Smoke (Underworld Cochinita)</h3>
  <p>Ancestral achiote and sour orange marinated pork, slow-cooked underground for 12 hours. Served in a scorching volcanic stone molcajete, topped with habanero-pickled onions and tortilla ash. The dish arrives at the table enveloped in a thick cloud of applewood smoke.</p>
`;

const overlay2 = document.createElement('div');
overlay2.classList.add('menu-overlay');
overlay2.innerHTML = `
  <h3>Shadows of Mayab (Venison Black Mole)</h3>
  <p>Seared venison medallion served at a perfect medium-rare, smothered in our artisanal black mole—crafted from over 30 ingredients and aged for 7 days. Resting on a bed of smoked sweet potato purée, this dish defines the complexity of Xibalbá.</p>
`;



const overlay3 = document.createElement('div');
overlay3.classList.add('menu-overlay');
overlay3.innerHTML = `<h3>Fire Offering (Ash Aguachile)</h3>
  <p>Fresh deep-sea shrimp cured in a citrus blend and charred dry-chili ash. A visually stunning dish where the deep obsidian liquid contrasts with vibrant cucumber and watermelon radish. Absolute freshness from the abyss.</p>
`;

const overlay4 = document.createElement('div');
overlay4.classList.add('menu-overlay');
overlay4.innerHTML = `
  <h3>Heart of the Earth (Roasted Bone Marrow)</h3>
  <p>Two prime beef bone marrow canoes roasted over an open flame, crusted with chinicuil salt (agave worm salt) and fried parsley. Accompanied by hand-pressed blue corn tortillas and a charred chili salsa representing the "blood of the earth."</p>
  `;


const overlay5 = document.createElement('div');
overlay5.classList.add('menu-overlay');
overlay5.innerHTML = `
  <h3>Black Maize Ritual (Octopus & Ash Tacos)</h3>
  <p>Tender octopus braised over charcoal, served on heirloom black corn tortillas with a mirror of squid ink emulsion and chile de árbol. Garnished with marigold petals and organic sprouts, evoking life blooming within the darkness.</p>
  `;

const overlay6 = document.createElement('div');
overlay6.classList.add('menu-overlay');
overlay6.innerHTML = `
  <h3>Obsidian Relic (Chocolate & Copal Dessert)</h3>
  <p>A 70% dark chocolate sphere resting on "edible soil" made of black sesame and cacao. Upon serving, it is doused in a hot hibiscus and mezcal reduction that melts the sphere to reveal a mamey mousse heart. Aromatized with a hint of edible copal incense.</p>
`;



    itemContent.appendChild(first);
    itemContent.appendChild(overlay1);
    itemContenttwo.appendChild(second);
    itemContenttwo.appendChild(overlay2);
    itemContentthree.appendChild(third);
    itemContentthree.appendChild(overlay3);
    itemContentfour.appendChild(fourth);
    itemContentfour.appendChild(overlay4);
    itemContentfive.appendChild(fifth);
    itemContentfive.appendChild(overlay5);
    itemContentsix.appendChild(sixth);
    itemContentsix.appendChild(overlay6);

    menuContent.appendChild(itemContent);
    menuContent.appendChild(itemContenttwo);
    menuContent.appendChild(itemContentthree);
    menuContent.appendChild(itemContentfour);
    menuContent.appendChild(itemContentfive);
    menuContent.appendChild(itemContentsix);

    menuWrapper.appendChild(title);
    menuWrapper.appendChild(menuContent);

    content.appendChild(menuWrapper);

}
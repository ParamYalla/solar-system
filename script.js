// Planet Data
const planetData = {
  Mercury: {
    img: "plt/mercury.png",
    info: "The smallest planet and closest to the Sun. It has no atmosphere and extreme temperatures.",
    diameter: "4,879 km",
    distance: "57.9 million km",
    moons: "0",
    day: "59 Earth days",
  },
  Venus: {
    img: "plt/venus.png",
    info: "The hottest planet with thick clouds of sulfuric acid. It rotates backwards!",
    diameter: "12,104 km",
    distance: "108.2 million km",
    moons: "0",
    day: "243 Earth days",
  },
  Earth: {
    img: "plt/earth.png",
    info: "Our home! The only known planet with life. 71% water, perfect distance from Sun.",
    diameter: "12,742 km",
    distance: "149.6 million km",
    moons: "1 (Moon)",
    day: "24 hours",
  },
  Mars: {
    img: "plt/mars.png",
    info: "The Red Planet. Has the largest dust storms and two tiny moons: Phobos & Deimos.",
    diameter: "6,779 km",
    distance: "227.9 million km",
    moons: "2",
    day: "24.6 hours",
  },
  Jupiter: {
    img: "plt/jupiter.png",
    info: "The largest planet. A gas giant with a Great Red Spot storm bigger than Earth.",
    diameter: "139,820 km",
    distance: "778.5 million km",
    moons: "95",
    day: "9.9 hours",
  },
  Saturn: {
    img: "plt/saturn.png",
    info: "Famous for its stunning rings made of ice and rock. It could float in water!",
    diameter: "116,460 km",
    distance: "1.434 billion km",
    moons: "146",
    day: "10.7 hours",
  },
  Uranus: {
    img: "plt/uranus.png",
    info: "Tilted on its side! It rolls around the Sun like a ball. Smells like rotten eggs.",
    diameter: "50,724 km",
    distance: "2.871 billion km",
    moons: "27",
    day: "17.2 hours",
  },
  Neptune: {
    img: "neptune.png",
    info: "Windiest planet! Gusts up to 2,100 km/h. Deep blue from methane in atmosphere.",
    diameter: "49,244 km",
    distance: "4.495 billion km",
    moons: "16",
    day: "16.1 hours",
  },
  Sun: {
    img: "plt/sun.png",
    info: "The Sun is the star at the center of the Solar System. It is a nearly perfect sphere of hot plasma, heated to incandescence by nuclear fusion reactions in its core, radiating the energy mainly as visible light and infrared radiation. It is by far the most important source of energy for life on Earth.",
    diameter: "1,391,016 km",
    

  },
};

// DOM
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close");
const planetName = document.getElementById("planetName");
const modalImg = document.getElementById("modalImg");
const planetInfo = document.getElementById("planetInfo");
const diameter = document.getElementById("diameter");
const distance = document.getElementById("distance");
const moons = document.getElementById("moons");
const day = document.getElementById("day");

// Open Modal
document.querySelectorAll(".planet").forEach((planet) => {
  planet.addEventListener("click", () => {
    const name = planet.dataset.name;
    const data = planetData[name];

    planetName.textContent = name;
    modalImg.src = data.img;
    planetInfo.textContent = data.info;
    diameter.textContent = data.diameter;
    distance.textContent = data.distance;
    moons.textContent = data.img;
    day.textContent = data.day;

    modal.style.display = "flex";
  });
});

// Close Modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

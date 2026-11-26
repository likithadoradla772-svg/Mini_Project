// =====================================
// HORTICULTURE CROP INFORMATION
// =====================================

const crops = [
  {
    name: "Tomato",
    emoji: "🍅",
    category: "vegetable",
    season: "Rabi and Kharif, depending on local climate",
    description: "Tomato is an important vegetable crop used in fresh food, cooking and processing. It grows well under suitable sunlight and balanced crop management.",
    soil: "Well-drained sandy loam to loamy soil rich in organic matter is suitable. Avoid waterlogged fields.",
    water: "Water regularly to maintain even soil moisture. Avoid excess watering and sudden changes in moisture.",
    care: "Use healthy seedlings, provide staking for suitable varieties, remove weeds and apply nutrients based on soil requirements.",
    pest: "Monitor for fruit borer, whiteflies, aphids and leaf diseases. Use field sanitation and integrated pest management.",
    harvest: "Harvest fruits at the required maturity stage. Pick carefully to avoid bruising.",
    notes: "Crop rotation, proper spacing and healthy seedlings help reduce common crop problems."
  },
  {
    name: "Chilli",
    emoji: "🌶️",
    category: "vegetable",
    season: "Season varies by region and irrigation availability",
    description: "Chilli is cultivated for its green and ripe fruits. It is used as a vegetable, spice and ingredient in food processing.",
    soil: "Well-drained loamy soil with good organic matter is preferred. Avoid fields with standing water.",
    water: "Provide moderate and regular irrigation. Avoid water stress during flowering and fruit development.",
    care: "Use healthy seedlings, maintain spacing, remove weeds and provide balanced nutrients according to crop stage.",
    pest: "Watch for thrips, mites, aphids, fruit borers and leaf curl symptoms. Remove severely affected plants where appropriate.",
    harvest: "Harvest green chillies when they reach suitable size, or allow fruits to mature for dry chilli.",
    notes: "Use clean planting material and monitor the crop regularly for pest and disease symptoms."
  },
  {
    name: "Brinjal",
    emoji: "🍆",
    category: "vegetable",
    season: "Can be grown in different seasons under suitable local conditions",
    description: "Brinjal is a popular vegetable crop. Its fruits vary in shape, size and colour depending on the variety.",
    soil: "Fertile, well-drained loamy soil with good organic matter is suitable.",
    water: "Irrigate regularly, especially during flowering and fruit formation. Avoid waterlogging.",
    care: "Transplant healthy seedlings, maintain proper spacing, remove weeds and support balanced plant growth.",
    pest: "Monitor for shoot and fruit borer, aphids, mites and leaf diseases. Remove affected shoots and fruits.",
    harvest: "Harvest fruits when they are tender, glossy and have reached the variety's suitable size.",
    notes: "Crop rotation and regular removal of damaged fruits help maintain crop health."
  },
  {
    name: "Coriander",
    emoji: "🌿",
    category: "vegetable",
    season: "Generally suited to cool and mild growing conditions",
    description: "Coriander is an important leafy herb and spice crop. Both its fresh leaves and dried seeds are used in cooking.",
    soil: "Loose, well-drained loamy soil with organic matter supports good growth.",
    water: "Keep the soil lightly moist during germination and early growth. Avoid excess irrigation.",
    care: "Sow seeds at suitable depth, thin crowded plants if needed and remove weeds regularly.",
    pest: "Watch for aphids, powdery mildew and leaf spot. Maintain airflow and avoid excessive moisture on foliage.",
    harvest: "Harvest leaves when plants are sufficiently established. For seeds, allow plants to mature and dry.",
    notes: "Succession sowing can provide a more regular supply of fresh coriander leaves."
  },
  {
    name: "Mango",
    emoji: "🥭",
    category: "fruit",
    season: "Flowering and harvesting seasons vary by variety and region",
    description: "Mango is a major tropical fruit crop valued for its taste, nutrition and commercial importance.",
    soil: "Deep, well-drained loamy soil is preferred. Avoid poorly drained locations.",
    water: "Young plants need regular watering. Established trees require irrigation according to soil moisture, weather and growth stage.",
    care: "Use healthy grafted plants, maintain tree basins, prune dead branches and apply nutrients based on soil and plant needs.",
    pest: "Monitor for mango hoppers, fruit flies, mealybugs and anthracnose. Maintain orchard sanitation.",
    harvest: "Harvest mature fruits carefully at the appropriate maturity stage for the variety and market.",
    notes: "Good orchard spacing, sanitation and timely monitoring support healthy trees and fruit quality."
  },
  {
    name: "Banana",
    emoji: "🍌",
    category: "fruit",
    season: "Can be cultivated through much of the year where water and climate are suitable",
    description: "Banana is a tropical fruit crop grown for its nutritious fruits and commercial value.",
    soil: "Deep, fertile, well-drained loamy soil rich in organic matter is suitable.",
    water: "Banana needs consistent soil moisture. Irrigate according to weather and soil conditions, avoiding waterlogging.",
    care: "Use healthy suckers or tissue-culture plants, remove unwanted suckers, support bunches when necessary and maintain field hygiene.",
    pest: "Watch for rhizome weevil, pseudostem borer, nematodes and leaf diseases. Use healthy planting material.",
    harvest: "Harvest bunches when fingers are well developed and fruits reach suitable maturity.",
    notes: "Wind protection, drainage and regular nutrient management are important for banana cultivation."
  },
  {
    name: "Guava",
    emoji: "🍐",
    category: "fruit",
    season: "Fruiting seasons depend on region, variety and management",
    description: "Guava is a hardy fruit crop valued for its vitamin-rich fruits and adaptability to different growing conditions.",
    soil: "Well-drained sandy loam to clay loam soil is suitable. Avoid prolonged waterlogging.",
    water: "Water young plants regularly. Adjust irrigation for mature trees according to rainfall and soil moisture.",
    care: "Prune as needed, remove dry branches, maintain orchard cleanliness and apply nutrients based on plant requirements.",
    pest: "Monitor for fruit flies, mealybugs, bark-eating caterpillars and wilt symptoms. Remove fallen and damaged fruits.",
    harvest: "Harvest fruits when they reach mature size and begin to develop the characteristic colour of the variety.",
    notes: "Fruit bagging and orchard sanitation can help protect fruits and improve quality."
  },
  {
    name: "Papaya",
    emoji: "🍈",
    category: "fruit",
    season: "Can be planted in suitable warm conditions with good drainage",
    description: "Papaya is a fast-growing tropical fruit crop known for its nutritious fruits and relatively quick production.",
    soil: "Light, fertile and well-drained soil is essential. Avoid waterlogged areas.",
    water: "Provide regular irrigation while avoiding excess water around the roots.",
    care: "Select healthy seedlings, maintain suitable spacing, remove weeds and provide balanced nutrition.",
    pest: "Monitor for mealybugs, mites, aphids, viral symptoms and root rot. Use healthy seedlings and field hygiene.",
    harvest: "Harvest fruits when they show early colour change and have reached suitable maturity.",
    notes: "Good drainage is especially important because papaya is sensitive to waterlogging."
  },
  {
    name: "Rose",
    emoji: "🌹",
    category: "flower",
    season: "Can flower in different seasons depending on variety and local climate",
    description: "Rose is an important ornamental and commercial flower crop grown for gardens, bouquets and decorative uses.",
    soil: "Fertile, well-drained loamy soil rich in organic matter is preferred.",
    water: "Water near the root zone when the soil begins to dry. Avoid prolonged wet foliage.",
    care: "Prune appropriately, remove faded flowers, maintain airflow and apply balanced nutrients.",
    pest: "Watch for aphids, thrips, mites, black spot and powdery mildew. Remove affected leaves and maintain plant hygiene.",
    harvest: "Cut flowers at the appropriate bud stage for the intended use, preferably during cooler hours.",
    notes: "Regular pruning and good air circulation support healthy growth and flowering."
  },
  {
    name: "Marigold",
    emoji: "🌼",
    category: "flower",
    season: "Can be grown in different seasons depending on variety and climate",
    description: "Marigold is a popular flower crop used for decoration, garlands, gardens and cultural occasions.",
    soil: "Well-drained loamy soil with moderate fertility is suitable.",
    water: "Water regularly during establishment and flowering, but avoid waterlogging.",
    care: "Transplant healthy seedlings, pinch growing tips where recommended and remove weeds.",
    pest: "Monitor for aphids, leaf miners, mites and fungal leaf spots. Maintain field sanitation.",
    harvest: "Harvest fully developed flowers at the appropriate stage for local market requirements.",
    notes: "Pinching and suitable spacing can encourage branching and more flowers in many varieties."
  },
  {
    name: "Jasmine",
    emoji: "🌼",
    category: "flower",
    season: "Flowering pattern varies by species, variety and local climate",
    description: "Jasmine is a fragrant flower crop widely used for garlands, worship, decoration and perfume production.",
    soil: "Well-drained fertile loamy soil with organic matter supports healthy growth.",
    water: "Provide regular watering during active growth. Reduce excess irrigation during wet periods.",
    care: "Prune after flowering as appropriate, remove dry branches and maintain clean growing areas.",
    pest: "Watch for budworms, mites, aphids and leaf spot. Remove affected plant parts and monitor plants regularly.",
    harvest: "Pick flower buds at the suitable stage, often during early morning, according to local market needs.",
    notes: "Regular pruning and careful harvesting help maintain plant shape and flower production."
  },
  {
    name: "Chrysanthemum",
    emoji: "🌻",
    category: "flower",
    season: "Often grown for seasonal flowering; timing depends on variety and day length",
    description: "Chrysanthemum is an ornamental flower crop grown in gardens and for cut flowers and decorative arrangements.",
    soil: "Well-drained fertile soil with good organic matter is preferred.",
    water: "Maintain even soil moisture, especially during active growth and flowering. Avoid waterlogging.",
    care: "Provide suitable spacing, pinch plants when recommended and remove faded flowers and dry leaves.",
    pest: "Monitor for aphids, thrips, mites, leaf miners and fungal diseases. Maintain airflow and sanitation.",
    harvest: "Harvest flowers when they reach the opening stage required for the intended market or decoration.",
    notes: "Variety selection, light conditions and timely pinching influence flowering and plant shape."
  }
];


// =====================================
// CROP GUIDE ELEMENTS
// =====================================

const cropGrid = document.getElementById("cropGrid");
const cropSearch = document.getElementById("cropSearch");
const cropTabs = document.getElementById("cropTabs");

const emptyCrop = document.getElementById("emptyCrop");
const cropInformation = document.getElementById("cropInformation");

let activeCategory = "all";
let selectedCrop = null;


// =====================================
// DISPLAY CROP BUTTONS
// =====================================

function displayCrops() {
  if (!cropGrid) return;

  const searchText = cropSearch
    ? cropSearch.value.trim().toLowerCase()
    : "";

  const filteredCrops = crops.filter(crop => {
    const matchesCategory =
      activeCategory === "all" ||
      crop.category === activeCategory;

    const matchesSearch =
      crop.name.toLowerCase().includes(searchText) ||
      crop.description.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  cropGrid.innerHTML = "";

  if (filteredCrops.length === 0) {
    cropGrid.innerHTML =
      '<p class="no-crops">No crops found. Try another search.</p>';
    return;
  }

  filteredCrops.forEach(crop => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "crop-item";

    button.innerHTML = `
      <span>${crop.emoji}</span>
      <strong>${crop.name}</strong>
    `;

    if (selectedCrop && selectedCrop.name === crop.name) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      showCropDetails(crop);
    });

    cropGrid.appendChild(button);
  });
}


// =====================================
// DISPLAY SELECTED CROP INFORMATION
// =====================================

function showCropDetails(crop) {
  selectedCrop = crop;

  if (emptyCrop) emptyCrop.hidden = true;
  if (cropInformation) cropInformation.hidden = false;

  document.getElementById("detailEmoji").textContent = crop.emoji;
  document.getElementById("detailTitle").textContent = crop.name;
  document.getElementById("detailSeason").textContent =
    "Growing season: " + crop.season;

  document.getElementById("detailDescription").textContent =
    crop.description;

  document.getElementById("detailSoil").textContent = crop.soil;
  document.getElementById("detailWater").textContent = crop.water;
  document.getElementById("detailCare").textContent = crop.care;
  document.getElementById("detailPest").textContent = crop.pest;
  document.getElementById("detailHarvest").textContent = crop.harvest;
  document.getElementById("detailNotes").textContent = crop.notes;

  displayCrops();
}


// =====================================
// CROP SEARCH
// =====================================

if (cropSearch) {
  cropSearch.addEventListener("input", displayCrops);
}


// =====================================
// CATEGORY FILTERS
// =====================================

if (cropTabs) {
  cropTabs.addEventListener("click", event => {
    const button = event.target.closest(".crop-tab");

    if (!button) return;

    activeCategory = button.dataset.category;

    document.querySelectorAll(".crop-tab").forEach(tab => {
      tab.classList.remove("selected");
    });

    button.classList.add("selected");

    selectedCrop = null;

    if (cropInformation) cropInformation.hidden = true;
    if (emptyCrop) emptyCrop.hidden = false;

    displayCrops();
  });
}


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}


// =====================================
// ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
  let currentSection = "home";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  navigationLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + currentSection
    );
  });
}


// =====================================
// BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  updateActiveNavigation();

  if (backToTop) {
    backToTop.classList.toggle(
      "show",
      window.scrollY > 450
    );
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


// =====================================
// AUTOMATIC FOOTER YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// =====================================
// INITIALIZE WEBSITE
// =====================================

displayCrops();
updateActiveNavigation();
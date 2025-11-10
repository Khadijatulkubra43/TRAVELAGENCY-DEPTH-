const container = document.getElementById("destination-container");
const loadMoreBtn = document.getElementById("loadMoreBtn");
let allDestinations = [];
let displayedCount = 0;
const itemsPerLoad = 6; // How many cards to show per click

async function loadDestinations() {
  try {
    const res = await fetch("https://traveller-jt36.onrender.com/destinations");
    allDestinations = await res.json();
    displayNextBatch(); // Initial load
  } catch (err) {
    console.error("Error loading destinations:", err);
    container.innerHTML = "<p style='text-align:center;color:red;'>Failed to load destinations.</p>";
  }
}

function displayNextBatch() {
  const fallbackImages = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
    "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1519824145371-296894a0daa9",
  ];

  const nextBatch = allDestinations.slice(displayedCount, displayedCount + itemsPerLoad);

  nextBatch.forEach((dest, i) => {
    const image = dest.image && dest.image.startsWith("http")
      ? dest.image
      : fallbackImages[(displayedCount + i) % fallbackImages.length];

    const card = document.createElement("div");
    card.className = "destination-card";
    card.innerHTML = `
      <div class="destination-image">
        <img src="${image}" alt="${dest.destination}" onerror="this.src='${fallbackImages[(displayedCount + i) % fallbackImages.length]}'">
      </div>
      <div class="card-content">
        <h5>${dest.destination || "Unknown Destination"}</h5>
        <p>${dest.country || "Unknown Country"}</p>
        <div class="rating">⭐ ${dest.rating || "4.5"}</div>
        <div class="customer-review">"${dest.review || "Amazing place! Loved it."}"</div>
      </div>
    `;
    container.appendChild(card);
  });

  displayedCount += nextBatch.length;

  // Hide button if all loaded
  if(displayedCount >= allDestinations.length){
    loadMoreBtn.style.display = "none";
  }
}

loadMoreBtn.addEventListener("click", displayNextBatch);

loadDestinations();
  // navbar
  function toggleMenu() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('active');
}
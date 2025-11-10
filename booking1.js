// Get references to DOM elements
const inputAddress1 = document.getElementById("inputAddress1");
const inputAddress2 = document.getElementById("inputAddress2");
const inputEmail4 = document.getElementById("inputEmail4");
const inputDate = document.getElementById("inputDate");
const inputPrice = document.getElementById("inputPrice");
const inputPhone = document.getElementById("inputPhone");
const booknowbutton = document.getElementById("booknowbutton");
const popupbox = document.getElementById("popupbox");
const sname = document.getElementById("sname");
const sfrom = document.getElementById("sfrom");
const sto = document.getElementById("sto");
const sdate = document.getElementById("sdate");
const sprice = document.getElementById("sprice");
const closeit = document.getElementById("closeit");
const populardestinations = document.getElementById("popularDestinations");

// Event listener for 'Book Now' button click
booknowbutton.addEventListener('click', (e) => {
    if (inputAddress1.value) {
        sname.textContent = inputAddress1.value;
        sfrom.textContent = inputAddress2.value;
        sto.textContent = inputEmail4.value;
        sdate.textContent = inputDate.value;
        sprice.textContent = getRandomInt(1000, 1500);

        // Show popup box
        setTimeout(()=> {
          popupbox.style.visibility = "visible";
        },1500)
       
        
        // Send booking request
        fetchRequest();
        e.preventDefault();
    } else {
        alert("Please enter required fields");
    }
});

// Event listener for closing the popup
closeit.addEventListener('click', () => {
    popupbox.style.visibility = "hidden";
});

// Fetch destinations on DOM content load
document.addEventListener('DOMContentLoaded', () => {

    fetchDestinations()
        .then(destinations => {
            destinations.forEach(destination => {
                const destinationCard = createDestinationCard(destination);
                populardestinations.appendChild(destinationCard);
            });
        })
        .catch(error => {
            console.error('Error fetching destinations:', error);
        });

        const urlParams = new URLSearchParams(window.location.search);
    const destinationName = urlParams.get('destination');
    const destinationCountry = urlParams.get('country');

    document.getElementById('inputEmail4').value = destinationName;
});

// Function to fetch destinations
 const container = document.getElementById("popularDestinations");

    async function fetchDestinations() {
      try {
        const res = await fetch('https://traveller-jt36.onrender.com/destinations?_limit=8');
        console.log("Response status:", res.status);
        const data = await res.json();
        console.log("Fetched data:", data);
        renderDestinations(data);
      } catch (err) {
        console.error("Error fetching destinations:", err);
        container.innerHTML = "<p style='color:red;'>Failed to load destinations.</p>";
      }
    }

    function renderDestinations(list = []) {
      if (!Array.isArray(list) || list.length === 0) {
        container.innerHTML = "<p>No destinations found.</p>";
        return;
      }

      const fallbackImages = [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
        "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=60",
        "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=800&q=60",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60",
      ];

      container.innerHTML = "";

      list.forEach((dest, idx) => {
        // Determine image URL
        let imgSrc = fallbackImages[idx % fallbackImages.length];
        if (dest.image) {
          if (dest.image.startsWith("http")) {
            imgSrc = dest.image;
          } else {
            imgSrc = "https://traveller-jt36.onrender.com" + dest.image;
          }
        }
        console.log(`Dest ${idx}: image path =`, dest.image, "→ using", imgSrc);

        const card = document.createElement("div");
        card.className = "destination-card";
        card.innerHTML = `
          <img src="${imgSrc}" alt="${dest.destination || 'Destination'}" onerror="this.src='${fallbackImages[idx % fallbackImages.length]}'">
          <div class="destination-info">
            <h3>${dest.destination || "Unknown"}</h3>
            <p>${dest.country || "Unknown Country"}</p>
            <div class="rating">⭐ ${dest.rating || "4.5"}</div>
            <div class="days">${dest.days || "N/A"} days</div>
          </div>
        `;
        container.appendChild(card);
      });
    }

    fetchDestinations();
// Function to send booking request
function fetchRequest() {
    fetch("https://traveller-jt36.onrender.com/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: inputAddress1.value,
            from: inputAddress2.value,
            to: inputEmail4.value,
            date: inputDate.value,
            price: getRandomInt(1000, 1500)
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        // Handle the response, if needed
        return response.json();  // Assuming the response is in JSON format
    })
    .catch(error => {
        console.error('Error during fetchRequest:', error);
    });
}

// Function to generate random integer
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}



// 

// document.addEventListener('DOMContentLoaded', function () {
//     const urlParams = new URLSearchParams(window.location.search);
//     const destinationName = urlParams.get('destination');
//     const destinationCountry = urlParams.get('country');

//     document.getElementById('inputEmail4').value = destinationName;
// });
  // navbar
  function toggleMenu() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('active');
}
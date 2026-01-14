// script.js (use in ex.html)
async function getLocation() {
  const locationField = document.getElementById("locationField");
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
        const data = await res.json();
        locationField.value = data.display_name;
      } catch {
        locationField.value = `Lat: ${lat}, Lon: ${lon}`;
      }
    });
  }
}
// Disable past dates for sowingDate
const sowingDateInput = document.getElementById("sowingDate");
const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, "0");
const dd = String(today.getDate()).padStart(2, "0");
const minDate = `${yyyy}-${mm}-${dd}`;
sowingDateInput.setAttribute("min", minDate);


document.getElementById("calculateBtn").addEventListener("click", () => {
  const crop = document.getElementById("cropSelect").value;
  const soil = document.getElementById("soilSelect").value;
  const n = parseFloat(document.getElementById("nInput").value) || 0;
  const p = parseFloat(document.getElementById("pInput").value) || 0;
  const k = parseFloat(document.getElementById("kInput").value) || 0;
  const ph = parseFloat(document.getElementById("phInput").value) || 7;
  const location = document.getElementById("locationField").value;

  if (crop === "Select your crop" || soil === "Select soil type") {
    alert("Please select crop and soil type!");
    return;
  }

  // Ideal values
  const targetNPK = {
    Wheat: { N: 120, P: 60, K: 40 },
    Maize: { N: 100, P: 70, K: 50 },
    Gram: { N: 40, P: 30, K: 20 },
    Soyabean: { N: 50, P: 40, K: 30 }
  };

  const tn = targetNPK[crop].N;
  const tp = targetNPK[crop].P;
  const tk = targetNPK[crop].K;

  const deficitN = tn - n;
  const deficitP = tp - p;
  const deficitK = tk - k;

  let phNote = "Ideal pH";
  if (ph < 6.0) phNote = "Acidic soil – consider liming";
  else if (ph > 7.5) phNote = "Alkaline soil – consider sulfur";

  const data = {
    farmer: "Demo Farmer",
    crop,
    soil,
    location,
    n, p, k, ph,
    tn, tp, tk,
    deficitN, deficitP, deficitK,
    phNote
  };

  localStorage.setItem("npkResult", JSON.stringify(data));
  window.location.href = "dashboard.html";
});

getLocation();

const messageBox = document.getElementById("message");
const language = document.getElementById("language");
const locationText = document.getElementById("location");
const statusText = document.getElementById("status");

let latitude = null;
let longitude = null;

// Voice-based emergency message
document.getElementById("speak").addEventListener("click", () => {
const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
alert("Voice recognition is not supported in this browser.");
return;
}

const recognition = new SpeechRecognition();
recognition.lang = language.value;
recognition.continuous = false;

recognition.onresult = (event) => {
messageBox.value = event.results[0][0].transcript;
};

recognition.onerror = () => {
alert("Voice recognition failed. Please try again.");
};

recognition.start();
});

// Capture GPS location
document.getElementById("gps").addEventListener("click", () => {
if (!navigator.geolocation) {
locationText.textContent = "GPS is not supported.";
return;
}

locationText.textContent = "Capturing location...";

navigator.geolocation.getCurrentPosition(
(position) => {
latitude = position.coords.latitude;
longitude = position.coords.longitude;

  locationText.textContent =
    "Location captured: " + latitude + ", " + longitude;
},
() => {
  locationText.textContent =
    "Unable to get location. Please allow location permission.";
},
{ enableHighAccuracy: true, timeout: 15000 }

);
});

// Submit emergency request
document.getElementById("submit").addEventListener("click", () => {
const message = messageBox.value.trim();

if (!message) {
alert("Please enter or speak your emergency message.");
return;
}

if (latitude === null || longitude === null) {
alert("Please capture your GPS location first.");
return;
}

const request = {
emergencyMessage: message,
latitude: latitude,
longitude: longitude,
mapLink: "https://www.google.com/maps?q=${latitude},${longitude}",
time: new Date().toLocaleString()
};

statusText.textContent =
"Emergency request prepared successfully!";

const result = JSON.stringify(request, null, 2);
alert("FloodSathi Emergency Request:\n\n" + result);

console.log(request);
});

const messageBox = document.getElementById("message");
const language = document.getElementById("language");
const locationText = document.getElementById("location");
const statusText = document.getElementById("status");

let latitude = null;
let longitude = null;

// VOICE EMERGENCY INPUT
document.getElementById("speak").addEventListener("click", () => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Voice recognition is not supported in this browser.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = language.value;
  recognition.continuous = false;

  recognition.onstart = () => {
    statusText.textContent = "Listening to your emergency...";
  };

  recognition.onresult = (event) => {
    messageBox.value = event.results[0][0].transcript;
    statusText.textContent = "Voice message captured. Please verify it.";
  };

  recognition.onerror = () => {
    statusText.textContent = "Voice recognition failed. Please try again.";
  };

  recognition.start();
});

// GPS LOCATION CAPTURE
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
        "Location captured: " +
        latitude + ", " + longitude;
    },

    () => {
      locationText.textContent =
        "Unable to get location. Allow location permission.";
    },

    {
      enableHighAccuracy: true,
      timeout: 15000
    }
  );
});

// EMERGENCY REQUEST SUBMISSION
document.getElementById("submit").addEventListener("click", () => {
  const message = messageBox.value.trim();

  if (!message) {
    alert("Please speak or type your emergency message.");
    return;
  }

  if (latitude === null || longitude === null) {
    alert("Please capture your GPS location first.");
    return;
  }

  // EMERGENCY PRIORITY
  const words = message.toLowerCase();

  const criticalWords = [
    "trapped",
    "drowning",
    "unconscious",
    "can't breathe",
    "cannot breathe"
  ];

  const highWords = [
    "injured",
    "elderly",
    "child",
    "medical",
    "flooded"
  ];

  let priority = "NORMAL";

  if (criticalWords.some(word => words.includes(word))) {
    priority = "CRITICAL";
  } else if (highWords.some(word => words.includes(word))) {
    priority = "HIGH";
  }

  // CREATE REQUEST
  const request = {
    id: "FS-" + Date.now(),
    emergencyMessage: message,
    latitude: latitude,
    longitude: longitude,
    mapLink: `https://www.google.com/maps?q=${latitude},${longitude}`,
    priority: priority,
    time: new Date().toLocaleString(),
    status: "PENDING"
  };

  // SAVE REQUEST FOR DASHBOARD
  let requests = JSON.parse(
    localStorage.getItem("floodSathiRequests") || "[]"
  );

  requests.unshift(request);

  localStorage.setItem(
    "floodSathiRequests",
    JSON.stringify(requests)
  );

  // CONFIRMATION
  statusText.textContent =
    "Emergency request saved in demo mode. ID: " + request.id;

  alert(
    "FloodSathi Emergency Request\n\n" +
    "Priority: " + priority + "\n" +
    "Message: " + message + "\n" +
    "Location: " + latitude + ", " + longitude +
    "\n\nRequest saved successfully in this browser."
  );

  // RESET FORM
  messageBox.value = "";
  latitude = null;
  longitude = null;

  locationText.textContent = "Location not captured yet.";
});

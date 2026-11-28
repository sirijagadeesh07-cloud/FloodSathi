
# 🌊 FloodSathi – Voice-First Emergency Communication System

**A disaster communication prototype designed to help people request rescue during floods and emergencies, especially when conventional mobile communication is unavailable.**

## 🚨 Problem Statement

During floods and natural disasters, people may become trapped or isolated. Mobile networks and internet connectivity can become unreliable, making it difficult to communicate their location and emergency needs to rescue teams.

FloodSathi aims to provide an alternative emergency communication approach using voice-based reporting, GPS location and a proposed ESP32-LoRa communication network.

## 💡 Our Solution

FloodSathi allows users to:
- Report emergencies using voice input or typed messages.
- Capture their current GPS location through the browser.
- Generate a unique emergency request ID.
- Categorise requests by priority.
- View emergency requests on a Rescue Dashboard.
- Update request status as In Progress or Rescued.

The long-term design uses ESP32 and LoRa modules to relay emergency information to a rescue receiver without depending on conventional mobile networks.

## ✨ Key Features

### 1. Voice-Based Emergency Reporting
Users can speak their emergency message instead of typing it. Browser speech recognition is used where supported.

### 2. GPS Location Capture
The website requests the user's location through the browser's Geolocation API and generates a Google Maps location link.

### 3. Emergency Priority Classification
Messages are classified into priority levels using keyword-based rules:
- CRITICAL
- HIGH
- NORMAL

### 4. Unique Request Identification
Every emergency request is assigned a unique request ID for identification.

### 5. Rescue Dashboard
The dashboard displays saved emergency requests, messages, priorities, timestamps and GPS links.

### 6. Request Status Management
Rescue requests can be marked as:
- PENDING
- IN PROGRESS
- RESCUED

### 7. Proposed LoRa Communication
The planned hardware architecture uses ESP32 and SX1278 LoRa modules to relay compact emergency data between nodes.

## 🏗️ System Architecture

```text
        PERSON IN EMERGENCY
                 |
                 v
       VOICE / TEXT INPUT
                 |
                 v
       EMERGENCY MESSAGE
                 |
                 v
        GPS LOCATION CAPTURE
                 |
                 v
       PRIORITY CLASSIFICATION
                 |
                 v
       UNIQUE REQUEST GENERATION
                 |
                 v
       ESP32 SENDER (PLANNED)
                 |
                 v
          LoRa RELAY
                 |
                 v
       RESCUE RECEIVER
                 |
                 v
        RESCUE DASHBOARD
```

**Note:** The ESP32-LoRa transmission and remote rescue receiver are part of the proposed hardware architecture. They are not yet connected to the current website prototype.

## 🛠️ Technologies Used

### Software
- HTML5
- CSS3
- JavaScript
- Web Speech API
- Browser Geolocation API
- Browser Local Storage
- GitHub Pages

### Planned Hardware
- ESP32 development boards
- SX1278 RA-01 LoRa modules
- GPS module
- Antennas for LoRa modules

## 🔄 How It Works

1. The user opens the FloodSathi website.
2. The user enters an emergency message using voice or text.
3. The browser captures the user's location after permission is granted.
4. The system assigns a priority level and generates a request ID.
5. The request is saved in the browser's local storage.
6. The Rescue Dashboard displays the saved requests.
7. The user can test status updates on the dashboard.

## 🌐 Live Demonstration

**Website:**  
https://sirjagadeesh07-cloud.github.io/FloodSathi/

**GitHub Repository:**  
https://github.com/sirjagadeesh07-cloud/FloodSathi

## ▶️ How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` using a local web server or deploy the files using GitHub Pages.
4. Allow microphone and location permissions when prompted.
5. Submit a sample emergency request.
6. Open `dashboard.html` in the same browser to view saved requests.

A secure HTTPS connection or localhost is generally required for browser microphone and location features.

## ⚠️ Current Prototype Limitations

- Emergency requests are currently stored in browser local storage.
- Requests are not automatically shared between different devices.
- LoRa hardware communication is not yet integrated.
- Real-time rescue-team communication is not yet implemented.
- Priority classification currently uses keyword-based rules and is not an AI model.
- Voice recognition depends on browser support and may require internet connectivity.

## 🚀 Future Enhancements

- Integrate ESP32 with SX1278 LoRa modules.
- Implement multi-hop LoRa communication.
- Integrate a physical GPS module.
- Build a central rescue receiver.
- Add a backend for sharing requests across devices.
- Develop offline emergency message transmission.
- Improve multilingual voice recognition.
- Add a reliable rescue-team notification system.

## 🌍 Applications

- Flood rescue operations
- Natural disaster response
- Rural emergency communication
- Remote and isolated communities
- Disaster management coordination

## 🎯 Project Vision

Our vision is to make emergency communication more accessible and reliable during disasters by combining voice-based reporting, location awareness and low-power wireless communication.

**FloodSathi – Every Emergency Message Deserves to Be Heard.**

---

const form = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Basic validation
  if (username === "" || password === "") {
    errorMessage.textContent = "Please enter both username and password.";
    errorMessage.style.display = "block";
    return;
  }

  // Check for "shiva" credentials (replace with actual authentication)
  if (username === "shiva" && password === "shiva") {
    // Redirect to transport details page
    window.location.href = "transport_details.html";
    errorMessage.style.display = "none";
  } else {
    errorMessage.textContent = "Invalid username or password.";
    errorMessage.style.display = "block";
  }
});
document.getElementById('track-bus-form').addEventListener('submit', function(event) {
    event.preventDefault(); 

    // Get form values
    const fromLocation = document.getElementById('from_location').value;
    const toLocation = document.getElementById('to_location').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Perform login validation (replace with your actual authentication logic)
    if (username === 'your_username' && password === 'your_password') { 
        // If login is successful, make an AJAX request to track the bus
        // ... (Your AJAX code here) ...

        // Example: 
        // const xhr = new XMLHttpRequest();
        // xhr.open('GET', `track_bus.php?from=${fromLocation}&to=${toLocation}`, true); 
        // xhr.onreadystatechange = function() { 
        //     // ... (Handle the response and display tracking information) ...
        // };
        // xhr.send();

    } else {
        alert('Invalid username or password.');
    }
});
function trackBus() {
    const fromLocation = document.getElementById('from_location').value;
    const toLocation = document.getElementById('to_location').value;
    const trackingResults = document.getElementById('tracking-results');
  
    // Replace this with your actual server-side logic 
    // to fetch bus schedules based on fromLocation and toLocation
    const sampleBusSchedules = [
      { busNo: "12C", time: "8:25 AM" },
      { busNo: "14B", time: "9:05 AM" },
      { busNo: "Tiruppur to Covai Local", time: "10:00 AM" },
      { busNo: "12B", time: "4:00 PM" }
    ];
  
    trackingResults.innerHTML = "<h2>Bus Details:</h2>";
  
    sampleBusSchedules.forEach(bus => {
      const busDetail = document.createElement('p');
      busDetail.textContent = `${bus.busNo}: ${bus.time}`;
      trackingResults.appendChild(busDetail);
    });
  }
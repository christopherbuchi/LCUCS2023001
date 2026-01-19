// --- PART A: Course Registration ---

// Select the form and table
let form = document.getElementById('regForm');
let tableBody = document.querySelector('#myTable tbody');

// Load data when page opens
window.onload = function() {
    loadTable();
    getApiData(); // Get the API data immediately
};

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Stop page refresh

    // Get values from inputs
    let name = document.getElementById('sName').value;
    let matric = document.getElementById('sMatric').value;
    let code = document.getElementById('cCode').value;
    let title = document.getElementById('cTitle').value;

    // Validate Matric Number using Regex
    // Pattern: LCU/CS/2023/001
    let pattern = /^[A-Z]+\/[A-Z]+\/\d{4}\/\d{3}$/;

    if (!pattern.test(matric)) {
        // alert("Please use the correct Matric format! (e.g. LCU/CS/2023/001)");
        return;
    }

    // Create a student object
    let student = {
        name: name,
        matric: matric,
        code: code,
        title: title
    };

    // Get existing data or start empty
    let existingData = JSON.parse(localStorage.getItem('myCourses')) || [];
    
    // Add new student
    existingData.push(student);

    // Save back to local storage
    localStorage.setItem('myCourses', JSON.stringify(existingData));

    // Refresh table and clear form
    loadTable();
    form.reset();
});

function loadTable() {
    let data = JSON.parse(localStorage.getItem('myCourses')) || [];
    tableBody.innerHTML = ""; // Clear current rows

    // Loop through data and create rows
    data.forEach(function(item) {
        let row = `<tr>
            <td>${item.name}</td>
            <td>${item.matric}</td>
            <td>${item.code}</td>
            <td>${item.title}</td>
        </tr>`;
        tableBody.innerHTML += row;
    });
}


// --- PART B: API Dashboard ---

let refreshBtn = document.getElementById('refreshBtn');
refreshBtn.addEventListener('click', getApiData);

function getApiData() {
    // DOM elements
    let loader = document.getElementById('loadingTxt');
    let errorMsg = document.getElementById('errorTxt');
    let content = document.getElementById('profileCard');

    // Reset display states
    loader.style.display = 'block';
    errorMsg.style.display = 'none';
    content.style.display = 'none';

    // Fetch data from Random User API
    fetch('https://randomuser.me/api/')
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            // Hide loader
            loader.style.display = 'none';

            // Get the first result
            let user = data.results[0];

            // Update HTML
            document.getElementById('p_img').src = user.picture.large;
            document.getElementById('p_name').innerText = user.name.first + " " + user.name.last;
            document.getElementById('p_email').innerText = user.email;
            document.getElementById('p_loc').innerText = user.location.city + ", " + user.location.country;

            // Show content
            content.style.display = 'block';
        })
        .catch(function(error) {
            console.log(error);
            loader.style.display = 'none';
            errorMsg.style.display = 'block';
        });
function getWeatherData() {
    let loader = document.getElementById('loadingTxt');
    let content = document.getElementById('apiContent');
    
    loader.style.display = 'block'; // Show "Loading..."
    content.style.display = 'none';

    // This is the Weather Station's address for Ibadan
    // Note: 'appid' is the secret key (I'm using a sample one here)
    let city = "Ibadan";
    let apiKey = "7e7f7b3c6a8f1b1e2d3c4a5b6f7e8d9c"; // Example Key
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            loader.style.display = 'none';
            
            // Getting the 3 fields we need:
            let temp = data.main.temp;         // 1. Temperature
            let desc = data.weather[0].description; // 2. Sky description
            let hum = data.main.humidity;      // 3. Humidity

            // Putting it on the screen
            document.getElementById('p_name').innerText = "Weather in " + data.name;
            document.getElementById('p_email').innerText = "Temp: " + temp + "°C";
            document.getElementById('p_loc').innerText = "Sky: " + desc + " | Humidity: " + hum + "%";
            
            content.style.display = 'block';
        })
        .catch(err => {
            loader.style.display = 'none';
            document.getElementById('errorTxt').style.display = 'block';
        });
}
}
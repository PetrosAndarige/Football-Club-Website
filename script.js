// Get references to HTML elements
const clubList = document.getElementById('club-list');
const searchInput = document.getElementById('search');
const clubDetailsContainer = document.getElementById('main');

// Attach an input event listener for the search input
searchInput.addEventListener('input', handleSearchInput);

const clubCardList = Array.from(document.getElementsByClassName("club-card"));

for (let index = 0; index < clubCardList.length; index++) {
    const element = array[index];
    element.addEventListener('click', handleClubClick);
    
}

// Initialize football club data and display all clubs
let clubData = footballClubs; 
displayClubs(footballClubs);


// Display football clubs in the club list
function displayClubs(clubs) {
    // Generate HTML for club cards and set it in the clubList element
    const clubCardsHTML = clubs.map(createClubCardHTML).join('');
    clubList.innerHTML = clubCardsHTML;
}

// Create HTML for a football club card
function createClubCardHTML(club) {
    return `
        <div class="club-card" onclick="handleClubClick(this);"><!-- Add onclick event -->
            <h2 class="ClubCardTitle">${club.name}</h2>
            <img src="${club.image}" alt="${club.name} Image" style="width:100%; height:20vh;">
            <p><b>League: </b>${club.league}</p>
            <p><b>City: </b>${club.city}</p>
            <button onclick="viewClubPlayers('${club.name}'); event.stopPropagation();" style="width:100%;">View Players</button>
        </div>
    `;
}

// Handle clicking on a football club card
function handleClubClick(club) {
    
   displayClubDetails(club);
    
}

// Display football club details
function displayClubDetails(club) {
   // Write your code here for task2
    titleOfClickedClubCard = club.querySelector(".ClubCardTitle").innerText;

    const clubData = footballClubs.find((club) => {return club.name == titleOfClickedClubCard});

    console.log(clubData);

    

    clubList.innerHTML = `
        <div class="club-details">
            <button onclick="window.location.reload()">Go Back</button>
            <h2 class="ClubCardTitle">${clubData.name}</h2>
            <img src="${clubData.image}" alt="${clubData.name} Image" style="height:70%;">
            <p><b>League: </b>${clubData.league}</p>
            <p><b>City: </b>${clubData.city}</p>
            <button onclick="viewClubPlayers('${clubData.name}'); event.stopPropagation();" style="width:100%;">View Players</button>
            <p><b>Description: </b>${clubData.description}</p>
        </div>
    `
}

function handleViewPlayersClick(club) {
    
   viewClubPlayers(club);
    
}

// Function to view club players
function viewClubPlayers(club) {
    titleOfClickedClubCard = document.querySelector(".ClubCardTitle").innerText;

    const clubData = footballClubs.find((club) => {return club.name == titleOfClickedClubCard});

    

    const names = clubData.players.map((player) => {return player.name});
    const positions = clubData.players.map((player) => {return player.position});
    const numbers = clubData.players.map((player) => {return player.number});
    const goals = clubData.players.map((player) => {return player.goals});
    const assists = clubData.players.map((player) => {return player.assists});



    
    


    clubList.innerHTML = "";
    let playerList = document.createElement("div");
    playerList.classList.add("player-list");
    clubList.append(playerList);
    
    const playerListTitle = document.createElement("h2");
    playerListTitle.innerText = clubData.name;
    playerListTitle.style.fontSize = "50px";

    playerList.append(playerListTitle);


    let backButton = document.createElement("div");
    backButton.innerHTML = `<button onclick="window.location.reload()" style="margin: 20px">Go Back</button>`;
    playerList.append(backButton);
    
    

    for (let index = 0; index < names.length; index++) {
        const playerCard = document.createElement("div");
        
        playerCard.innerHTML = `
            <div class="player-card">
                <h2>${names[index]}</h2>
                <p>Position: ${positions[index]}<p>
                <p>Number: ${numbers[index]}<p>
                <p>Goals: ${goals[index]}<p>
                <p>Assists: ${assists[index]}<p>
            </div>
        
        `
        ;

        playerList.append(playerCard);
        


        
    }

    
    
    



    

    
}

// Handle search input and filter clubs
function handleSearchInput() {
    let searchVal = document.getElementById("search").value.toLowerCase();
    let searchedList = footballClubs.filter((club) => {
        const clubData = `${club.name} ${club.league} ${club.city} ${club.stadium} ${club.description} ${club.players.map((player) => {return player.name}).join(", ")}`;
        //console.log(club.players.map(() => {return club.players}).join(" "));
        return clubData.toLowerCase().includes(searchVal);
    });
    displayClubs(searchedList);
}


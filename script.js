// script.js
const rooms = [
  {
    id: 1,
    type: 'Single',
    price: 1000,
    image: 'https://via.placeholder.com/400x200?text=Single+Room',
    amenities: 'WiFi, AC, TV'
  },
  {
    id: 2,
    type: 'Double',
    price: 1800,
    image: 'https://via.placeholder.com/400x200?text=Double+Room',
    amenities: 'WiFi, AC, TV, Mini Bar'
    
  },
  {
    id: 3,
    type: 'Suite',
    price: 2500,
    image: 'https://via.placeholder.com/400x200?text=Suite',
    amenities: 'WiFi, AC, TV, Mini Bar, Jacuzzi'
  }
];

function displayRooms(filteredRooms = rooms) {
  const listings = document.getElementById('roomListings');
  listings.innerHTML = '';
  filteredRooms.forEach(room => {
    listings.innerHTML += `
      <div class="room">
        <img src="${room.image}" alt="${room.type} Room">
        <div class="room-details">
          <h3>${room.type} Room - ₹${room.price}/night</h3>
          <p>Amenities: ${room.amenities}</p>
          <button onclick="showReservationForm(${room.id})">Book</button>
        </div>
      </div>`;
  });
}

function filterRooms() {
  const type = document.getElementById('roomType').value;
  const filtered = type ? rooms.filter(room => room.type === type) : rooms;
  displayRooms(filtered);
}

let selectedRoomId = null;

function showReservationForm(roomId) {
  selectedRoomId = roomId;
  document.getElementById('reservationSection').style.display = 'block';
  document.getElementById('resCheckin').value = document.getElementById('checkin').value;
  document.getElementById('resCheckout').value = document.getElementById('checkout').value;
}

function reserveRoom(event) {
  event.preventDefault();
  const name = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  const checkin = document.getElementById('resCheckin').value;
  const checkout = document.getElementById('resCheckout').value;

  alert(`Booking confirmed for ${name} (Room ID: ${selectedRoomId}) from ${checkin} to ${checkout}`);
  document.getElementById('reservationSection').style.display = 'none';
}

displayRooms();

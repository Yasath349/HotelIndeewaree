// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        icon.style.color = '#1a1a1a'; // Dark color for close icon on white bg
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        if (window.scrollY <= 50) {
            icon.style.color = '#fff';
        }
    }
});

// Close mobile menu when link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        if (window.scrollY <= 50) {
            icon.style.color = '#fff';
        }
    });
});

// Pre-fill room type in booking form when "Book Now" is clicked on a room card
function selectRoom(roomName) {
    const roomSelect = document.getElementById('room-type');
    for (let i = 0; i < roomSelect.options.length; i++) {
        if (roomSelect.options[i].value === roomName) {
            roomSelect.selectedIndex = i;
            break;
        }
    }
}

// WhatsApp Booking Integration
const bookingForm = document.getElementById('booking-form');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const checkIn = document.getElementById('check-in').value;
    const checkOut = document.getElementById('check-out').value;
    const guests = document.getElementById('guests').value;
    const roomType = document.getElementById('room-type').value;
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    
    // Format the message
    const message = `*New Booking Request - INDEEWAREE Lake View Resort*%0A%0A` +
                    `*Name:* ${name}%0A` +
                    `*Phone/WhatsApp:* ${phone}%0A` +
                    `*Room Type:* ${roomType}%0A` +
                    `*Check-in:* ${checkIn}%0A` +
                    `*Check-out:* ${checkOut}%0A` +
                    `*Guests:* ${guests}%0A%0A` +
                    `Please confirm availability. Thank you!`;
    
    // Hotel WhatsApp Number (Without + or spaces)
    const hotelWhatsApp = '94715546370'; 
    
    // Open WhatsApp Web/App
    const whatsappUrl = `https://wa.me/${hotelWhatsApp}?text=${message}`;
    window.open(whatsappUrl, '_blank');
});

// Set minimum date for check-in and check-out to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('check-in').setAttribute('min', today);

document.getElementById('check-in').addEventListener('change', function() {
    document.getElementById('check-out').setAttribute('min', this.value);
});

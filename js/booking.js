function submitBooking(e) {
  e.preventDefault();

  const name = document.getElementById('bookName')?.value.trim();
  const phone = document.getElementById('bookPhone')?.value.trim();
  const checkin = document.getElementById('bookCheckin')?.value;
  const checkout = document.getElementById('bookCheckout')?.value;
  const guests = document.getElementById('bookGuests')?.value;
  const requests = document.getElementById('bookRequests')?.value.trim();

  if (!name || !phone || !checkin || !checkout) {
    showToast('Please fill in all required fields.', 'fa-exclamation-circle');
    return;
  }

  if (new Date(checkout) <= new Date(checkin)) {
    showToast('Check-out date must be after check-in date.', 'fa-exclamation-circle');
    return;
  }

  const selectedRoom = document.querySelector('input[name="roomType"]:checked');
  const roomType = selectedRoom ? selectedRoom.value : 'Standard';

  const roomPrices = { Standard: 2500, Deluxe: 4000, Suite: 6000 };
  const nights = Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24));
  const total = roomPrices[roomType] * nights;

  showToast(`Booking confirmed! ${roomType} - ₹${total} for ${nights} night(s). We'll contact you shortly.`, 'fa-check-circle');

  // WhatsApp message
  const message = encodeURIComponent(
    `Hi Mandonas! I'd like to book a room:\n\nName: ${name}\nPhone: ${phone}\nRoom: ${roomType}\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nGuests: ${guests}\nNights: ${nights}\nTotal: ₹${total}${requests ? `\nRequests: ${requests}` : ''}`
  );
  window.open(`https://wa.me/919XXXXXXXXX?text=${message}`, '_blank');
}

// Room option selection styling
document.addEventListener('DOMContentLoaded', () => {
  const roomOptions = document.querySelectorAll('.room-option');
  roomOptions.forEach(option => {
    option.addEventListener('click', () => {
      roomOptions.forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
      const radio = option.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    });
  });

  // Auto-set check-in to tomorrow, check-out to day after
  const checkinInput = document.getElementById('bookCheckin');
  const checkoutInput = document.getElementById('bookCheckout');
  if (checkinInput && checkoutInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(dayAfter.getDate() + 2);

    checkinInput.value = tomorrow.toISOString().split('T')[0];
    checkoutInput.value = dayAfter.toISOString().split('T')[0];
  }
});

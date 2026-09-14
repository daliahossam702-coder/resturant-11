
        const reservationForm = document.getElementById('reservationForm');
        const successMessage = document.getElementById('successMessage');
        const dateInput = document.getElementById('date');

        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;

        reservationForm.addEventListener('submit', function (event) {
            event.preventDefault();
             
            if (!reservationForm.checkValidity()) {
                reservationForm.classList.add('was-validated');
                return;
            }

            const reservation = {
                fullName: document.getElementById('fullName').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                email: document.getElementById('email').value.trim(),
                guests: document.getElementById('guests').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                notes: document.getElementById('notes').value.trim()
            };

            localStorage.setItem('latestReservation', JSON.stringify(reservation));
            successMessage.textContent = `Thank you, ${reservation.fullName}! Your reservation request for ${reservation.date} at ${reservation.time} has been submitted.`;
            successMessage.classList.add('show');
            reservationForm.reset();
            reservationForm.classList.remove('was-validated');
            dateInput.min = today;
        });
    
        // Navbar scroll effect
        const navbar = document.getElementById('navbar');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('bg-slate-900', 'shadow-md', 'py-2');
                navbar.classList.remove('bg-transparent', 'py-4');
            } else {
                navbar.classList.remove('bg-slate-900', 'shadow-md', 'py-2');
                navbar.classList.add('bg-transparent', 'py-4');
            }
        });

        // Mobile Menu Toggle
        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });

        // Modal Logic
        const bookingModal = document.getElementById('bookingModal');
        const selectedRoomText = document.getElementById('selectedRoomText');

        function openBookingModal(roomName = null) {
            bookingModal.classList.remove('hidden');
            if (roomName) {
                selectedRoomText.textContent = `Booking: ${roomName}`;
                selectedRoomText.classList.remove('hidden');
            } else {
                selectedRoomText.textContent = "General Booking";
            }
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }

        function closeBookingModal() {
            bookingModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }

        // Form Simulation
        function handleBooking(event) {
            event.preventDefault();
            // Simulate processing
            const btn = event.target.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            
            btn.innerText = "Processing...";
            btn.disabled = true;

            setTimeout(() => {
                closeBookingModal();
                btn.innerText = originalText;
                btn.disabled = false;
                event.target.reset();
                showToast();
            }, 1500);
        }

        function showToast() {
            const toast = document.getElementById('successToast');
            toast.classList.remove('translate-y-24'); // Slide up
            setTimeout(() => {
                toast.classList.add('translate-y-24'); // Slide down
            }, 4000);
        }

        // Initialize Date inputs to today/tomorrow
        const dates = document.querySelectorAll('input[type="date"]');
        if(dates.length > 0) {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);

            // Just setting min attributes for better UX
            dates.forEach(date => {
                date.min = today.toISOString().split('T')[0];
            });
        }
        const form = document.getElementById("contactForm");
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            document.querySelectorAll("small").forEach(x => x.textContent = "");
            document.getElementById("contactSuccess").textContent = "";
            let ok = true;
            const name = document.getElementById("contactName").value.trim();
            const email = document.getElementById("contactEmail").value.trim();
            const subject = document.getElementById("contactSubject").value.trim();
            const msg = document.getElementById("contactMessage").value.trim();
            if (name.length < 3) { document.getElementById("nameError").textContent = "Name must be at least 3 characters."; ok = false; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById("emailError").textContent = "Please enter a valid email."; ok = false; }
            if (subject.length < 3) { document.getElementById("subjectError").textContent = "Please enter a subject."; ok = false; }
            if (msg.length < 10) { document.getElementById("messageError").textContent = "Message must be at least 10 characters."; ok = false; }
            if (!ok) return;
            document.getElementById("contactSuccess").textContent = "Your message has been sent successfully!";
            form.reset();
        });
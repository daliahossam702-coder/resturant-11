
     
        const counters = document.querySelectorAll(".counter");
        let started = false;

        function animateCounters() {
            counters.forEach(counter => {
                const target = +counter.getAttribute("data-target");
                const duration = 1400;
                const startTime = performance.now();

                function update(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    counter.textContent = Math.floor(progress * target);
                    if (progress < 1) requestAnimationFrame(update);
                    else counter.textContent = target;
                }
                requestAnimationFrame(update);
            });
        }

        const statsSection = document.querySelector(".stats-section");
        if (statsSection) {
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !started) {
                        started = true;
                        animateCounters();
                    }
                });
            }, { threshold: 0.4 });
            observer.observe(statsSection);
        }
    
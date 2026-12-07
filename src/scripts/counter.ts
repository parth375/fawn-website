const counters = document.querySelectorAll<HTMLElement>(
    '[data-counter]'
);

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);

function animateCounter(element: HTMLElement) {
    const target = Number(element.dataset.counter);
    const suffix = element.dataset.suffix ?? '';
    const duration = 750;

    if (!Number.isFinite(target)) return;

    if (reducedMotion.matches) {
        element.textContent = `${target}${suffix}`;
        return;
    }

    const startTime = performance.now();

    function update(currentTime: number) {
        if (reducedMotion.matches) {
            element.textContent = `${target}${suffix}`;
            return;
        }

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const value = Math.floor(target * easedProgress);

        element.textContent = `${value}${suffix}`;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = `${target}${suffix}`;
        }
    }

    requestAnimationFrame(update);
}

if (
    !reducedMotion.matches &&
    'IntersectionObserver' in window
) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target as HTMLElement);
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.5,
        }
    );

    counters.forEach((counter) => {
        observer.observe(counter);
    });
}
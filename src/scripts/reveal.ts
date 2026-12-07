const motionPreference = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);

const targets = document.querySelectorAll<HTMLElement>('.reveal');

if (
    !motionPreference.matches &&
    'IntersectionObserver' in window &&
    targets.length > 0
) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.09,
        }
    );

    targets.forEach((element) => {
        observer.observe(element);
    });

    document.documentElement.classList.add('motion-ready');

    motionPreference.addEventListener('change', (event) => {
        if (event.matches) {
            observer.disconnect();

            targets.forEach((element) => {
                element.classList.add('revealed');
            });

            document.documentElement.classList.remove('motion-ready');
        }
    });
}
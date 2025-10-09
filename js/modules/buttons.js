export function buttonHovers() {
    const mainNavLinks = gsap.utils.toArray('.btn');
    mainNavLinks.forEach(link => {
        link.addEventListener('mouseleave', e => {
            // add class
            link.classList.add('btn-hover-off');
        });
        link.ontransitionend = function() {
            //remove class
            link.classList.remove('btn-hover-off');
        }
    });
}
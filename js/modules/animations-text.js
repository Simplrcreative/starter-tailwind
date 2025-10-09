export function animationsText() {
    // Split text into spans
    let typeSplit = new SplitType("[text-split]", {
        types: "words, chars",
        tagName: "span"
    });
    

    // Link timelines to scroll position
    function createScrollTrigger(triggerElement, timeline) {
        // Reset tl when scroll out of view past bottom of screen
        ScrollTrigger.create({
            trigger: triggerElement,
            start: "top bottom",
            onLeaveBack: () => {
                timeline.progress(0);
                timeline.pause();
            }
        });
        // Play tl when scrolled into view (60% from top of screen)
        ScrollTrigger.create({
            trigger: triggerElement,
            start: "top 80%",
            onEnter: () => {
                timeline.play();
            }
        });
    }

    
    

    $("[words-slide-up]").each(function (index) {
        let tl = gsap.timeline({ paused: true });
        tl.from($(this).find(".word"), { opacity: 0, yPercent: 100, duration: 0.5, ease: "back.out(2)", stagger: { amount: 0.5 } });
        createScrollTrigger($(this), tl);
    });


    $("[words-rotate-in]").each(function (index) {
        let tl = gsap.timeline({ paused: true });
        tl.set($(this).find(".word"), { transformPerspective: 1000 });
        tl.from($(this).find(".word"), { rotationX: -90, duration: 0.6, ease: "power2.out", stagger: { amount: 0.6 } });
        createScrollTrigger($(this), tl);
    });

    $("[words-slide-from-right]").each(function (index) {
        let tl = gsap.timeline({ paused: true });
        tl.from($(this).find(".word"), { opacity: 0, x: "1em", duration: 0.6, ease: "power2.out", stagger: { amount: 0.2 } });
        createScrollTrigger($(this), tl);
    });
   
    $("[letters-slide-up]").each(function (index) {
        let tl = gsap.timeline({ paused: true });
        tl.from($(this).find(".char"), {delay:0.4, yPercent: 100, duration: 1.5, ease: "power4.out", stagger: { amount: 0.5 } });
        createScrollTrigger($(this), tl);
    });


    $("[letters-slide-down]").each(function (index) {
        let tl = gsap.timeline({ paused: true });
        tl.from($(this).find(".char"), { yPercent: -120, duration: 0.3, ease: "power1.out", stagger: { amount: 0.7 } });
        createScrollTrigger($(this), tl);
    });

    $("[letters-fade-in]").each(function (index) {
        let tl = gsap.timeline({ paused: true });
        tl.from($(this).find(".char"), { opacity: 0, duration: 0.2, ease: "power1.out", stagger: { amount: 0.8 } });
        createScrollTrigger($(this), tl);
    });

    $("[letters-rotate]").each(function (index) { 
        let tl = gsap.timeline({ paused: true });
        tl.set($(this).find(".word"), { perspective: 1000 });
        tl.from($(this).find(".char"), {rotateX: 90, duration: 0.3, ease: "power1.out", stagger: { amount: 0.25 } });
        createScrollTrigger($(this), tl);
    });


    $("[letters-fade-in-random]").each(function (index) {
        let tl = gsap.timeline({ paused: true });
        tl.from($(this).find(".char"), { opacity: 0, duration: 0.05, ease: "power1.out", stagger: { amount: 0.4, from: "random" } });
        createScrollTrigger($(this), tl);
    });
    $("[line-grow]").each(function (index) {
        let tl = gsap.timeline({ paused: true });
        tl.to($(this), { scaleX: 1, duration: 1, ease: "power1.out"});
        createScrollTrigger($(this), tl);
    });

    // Avoid flash of unstyled content
    gsap.set("[text-split]", { opacity: 1 });


    // Define the animations and triggers
    const animations = [
        { trigger: "fade", animation: { opacity: 0, duration: 1}, start: "top 95%", ease: "linear"},
        { trigger: "fadeslow", animation: { opacity: 0, duration: 2}, start: "top 95%", ease: "linear"},
        { trigger: "fademove", animation: { opacity: 0, y: 30,duration: 0.8}, start: "top 95%" },
        { trigger: "fadescale", animation: { opacity: 0, y: 30,scaleY:1.1,duration: 0.8}, start: "top 95%" },
        { trigger: "scale", animation: { x: 0, y: 20, scaleY: 1.3,opacity: 0, transformOrigin:'top top',duration: 0.6 }, start: "top 95%" },
        { trigger: "move", animation: {  opacity: 0, left:100, duration: 1.6, ease: "power4.out" }, start: "top 95%" },
    ];


    animations.forEach((anim) => {
        const elements = document.querySelectorAll(`[data-trigger='${anim.trigger}']`);
        elements.forEach((element, index) => {
            gsap.from(element, {
                ...anim.animation,
                    scrollTrigger: {
                    trigger: element,
                    start: anim.start,
                    toggleActions: "restart none none reverse",
                },
                delay: parseFloat(element.getAttribute("data-delay")),
            });
        });
    });

    // Hero scrub animation
    gsap.to('.heroScrubAnimation', {
        duration: 1,
        //scale:1.2,
        opacity:0,
        y:'50%',
        ease: "none",
        scrollTrigger: {
            trigger: '.heroScrubAnimation',
            //markers:true,
            start: 'top top', 
            end: '130% top',
            scrub: true,
            onEnter: () => {
                //console.log('onEnter')
            },
            onLeave: () => {
                //console.log('onLeave')
                const videoElement = document.querySelector('.autoplayVideo');
                if (videoElement) {
                    //videoElement.pause();
                }
            },
            onEnterBack: () => {
                //console.log('onEnterBack')
                const videoElement = document.querySelector('.autoplayVideo');
                if (videoElement) {
                    //videoElement.play();
                }
            },
            onLeaveBack: () => {
                //console.log('onLeaveBack')
            }
        }
    });


    // Footer Oom!
    ScrollTrigger.matchMedia({
        "(min-width:767px)": function() {     
            setTimeout(() => {
                gsap.set(".footer-container", { yPercent: -50, opacity:0, rotationX: '-5deg', transformOrigin: '50% 100%'});
                const uncover = gsap.timeline({ paused: true });
                uncover.to(".footer-container", { yPercent: 0, opacity:1, rotationX: '0', ease: "none" });
                ScrollTrigger.create({
                    trigger: ".footer-start",
                    start: "bottom bottom",
                    endTrigger: "footer",
                    end: "bottom bottom",
                    animation: uncover,
                    scrub: true,
                    id: "footer",
                });
            },900 );
        }
    });

    // GSDevTools.create();
}
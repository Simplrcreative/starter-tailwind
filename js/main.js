//BASIC IMPORTS
import { animationsText } from './modules/animations-text.js';
import { lazyload } from './modules/lazyload.js';
import { nav } from './modules/nav.js';
//import { buttons } from './modules/buttons.js';
//import { forms } from './modules/forms.js';


console.log('[MAIN JS VER 1.0]');

//NAV
nav();

//LENIS
const lenis = new Lenis({
    lerp: 0.08,
    wheelMultiplier: 1.3, 
    smooth: true,
    duration: 1.3,
    direction: "vertical",
    smoothTouch: false,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

lenis.stop();

//DOM LOADED
document.addEventListener("DOMContentLoaded", function() {
    setTimeout(function() {
        document.body.classList.add("website-loaded");
        lenis.start(); // Start Lenis on initial page load

        gsap.from("[in]", {
            opacity: 0,
            x: 60,
            duration:0.8, 
            delay: 3.2,
            ease: "power4.out",
        });

        gsap.from($("[anim-chars] .char"), { 
            delay: 3.2,
            opacity: 0, duration: 0.2, ease: "power1.out", stagger: { amount: 0.6 }
        });
        gsap.from($("[anim-fade]"), { 
            delay: 3.5,
            opacity: 0, 
            duration: 0.6,
        });

    }, 100);

});

//GSAP INIT
gsap.registerPlugin(ScrollTrigger);

//BARBA INIT
barba.init({
    debug: true,
    timeout: 8000,
    // Namespace for the current page
    views: [
        {
            namespace: 'single',
            beforeEnter (data){
               
            },
            afterEnter (data){
                
            }
        },
    ],
    transitions: [{
        sync: true,
        name: 'opacity-transition',
        leave(data) {
            lenis.stop();

            // Set layer opacity on current outgoing container
            gsap.set(data.current.container.querySelector(".transition-layer"), {  opacity:1});
            return gsap.to(data.current.container, {
                duration: 1.5,
                //clipPath: "inset(100% 0% 0% 0%)", /* Top to Bottom */
                //clipPath: "inset(0% 0% 100% 0%)", /* Bottom to Top */
                //clipPath: "inset(0% 0% 0% 100%)", /* Left to Right */
                clipPath: "inset(0% 100% 0% 0%)", /* Right to Left */
                //x:'-50%',
                ease: "power4.out",
                onComplete: () => {
                    data.current.container.style.display = 'none';
                }
            });
        },

        enter(data) {
            // Add class while transitioning
            setTimeout(() => {
                document.querySelector('html').classList.remove('transitioning');
            },1500);

            // Transition in text animations for next container
            let typeSplit = new SplitType(data.next.container.querySelectorAll("[text-split]"), {
                types: "words, chars",
                tagName: "span"
            });

            gsap.from(data.next.container.querySelectorAll("[anim-chars] .char"), { 
                delay:0.8,
                opacity: 0, duration: 0.15,  ease: "power1.out", stagger: { amount: 0.6 }
            });

            gsap.from(data.next.container.querySelectorAll("[anim-fade]"), { 
                delay: 1.2,
                opacity: 0, 
                duration: 0.6,
            });


            // Set next container to fixed position
            gsap.set(data.next.container, {  position: "fixed", zIndex:"1", inset:"0", display: "block"});

            // Next container animation
            return {
                timeout: setTimeout(() => {
                    $('.main-nav').removeClass('nav-change');
                }, 1000),
                animation: gsap.from(data.next.container, {
                    // Clip path reveal
                    //clipPath: "inset(0% 0% 100px 0%)", /* Top to Bottom */
                    //clipPath: "inset(100% 0% 0% 0%)", /* Bottom to Top */
                    //clipPath: "inset(0% 100% 0% 0%)", /* Left to Right */
                    clipPath: "inset(0% 0% 0% 100%)", /* Right to Left */
                    duration: 1.5,
                    ease: "power4.out",
                    onComplete: () => {
                        window.scrollTo(0, 0);
                        data.next.container.style.display = 'block';
                        gsap.set(data.next.container, { clearProps: 'all' }); // Remove position: "fixed"
                        setTimeout(() => {
                            lenis.start();
                            //ScrollTrigger.refresh();
                        },50 );
                    }
                })
            };
        }
    }]

});

//BARBA BEFORE ENTER
barba.hooks.beforeEnter ((data) => {

})

//BARBA ENTER
barba.hooks.enter ((data) => {

})

//BARBA AFTER ENTER
barba.hooks.afterEnter ((data) => {
      
    lazyload();
    //buttons();

    setTimeout(() => {
        $('.autoplayVideo').each(function() {
            this.play();
        });
        animationsText();
    }, 50);
  
    if ( window.location.hash ) {
        setTimeout(function() {
            $('html,body').animate({
            scrollTop: $(window.location.hash).offset().top - 80 
            }, 1000);
        }, 100);
    }

    $("a").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            if (typeof lenis !== "undefined" && typeof lenis.scrollTo === "function") {
                lenis.scrollTo(hash, {
                    duration: 1,
                    offset: -80
                });
            } else {
                $('html, body').animate({
                    scrollTop: $(hash).offset().top - 80
                }, 1000, function () {
                    window.location.hash = hash;
                });
            }
        }
    });



    $(document).on('lity:open', function () {
        lenis.stop();
        $('.lity').attr('data-lenis-prevent', '');
        $('video').each(function() {
            this.pause();
        });
    });

    $(document).on('lity:close', function () {
        lenis.start();
        $('video').each(function() {
            this.play();
        });
    });
    
    // Page specific functions
    const createFunctionExecutionTracker = () => {
        const executedFunctions = new Set();
        return (functionName) => {
            if (!executedFunctions.has(functionName)) {
                executedFunctions.add(functionName);
                return true;
            }
            return false;
        };
    };
    const shouldExecuteFunction = createFunctionExecutionTracker();
    const targetElement = data.next.container;
    const elementsWithFunction = targetElement.querySelectorAll('[data-function]');
    elementsWithFunction.forEach(async (element) => {
        const functionName = element.dataset.function;
        const delay = parseInt(element.dataset.functionDelay, 10) || 0;
        if (shouldExecuteFunction(functionName)) {
            try {
                const { default: dynamicFunction } = await import(`./modules/${functionName}.js?v=22`);
                if (typeof dynamicFunction === 'function') {
                    setTimeout(() => {
                        dynamicFunction();
                    }, delay);
                } else {
                    console.warn(`Module for ${functionName} does not export a function.`);
                }
            } catch (error) {
                console.log(`Module for ${functionName} does not exist.`);
            }
        }
    });

})

//BARBA BEFORE LEAVE
let isFirstLoad = true;
barba.hooks.beforeLeave ((data) => {
    const updateItems = $(data.next.html).find('[data-barba-update]');
    $('[data-barba-update]').each(function(index) {
        const updateItem = $(updateItems[index]).get(0);
        if (updateItem) {
            const newClasses = updateItem.classList.value;
            setTimeout(() => {
                $(this).attr('class', newClasses);
            }, 50 );
        }
    });
    
    isFirstLoad = false;

    document.querySelector('html').classList.add('transitioning');

    setTimeout(() => {
        $('body').removeClass().addClass('website-loaded');
    },300 );

    $('.nav-holder').removeAttr('data-lenis-prevent');
})

//BARBA AFTER LEAVE
barba.hooks.afterLeave ((data) => {
    let triggers = ScrollTrigger.getAll();
    triggers.forEach(trigger => {
        let triggerElement = typeof trigger.trigger === 'string' ? document.querySelector(trigger.trigger) : trigger.trigger;
        if (triggerElement && triggerElement.closest('[data-barba="container"]')) {
            trigger.kill();
        }
    });

})
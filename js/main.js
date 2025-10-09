//BASIC IMOPORTS
import { animationsText } from './modules/animations-text.js';
import { lazyload } from './modules/lazyload.js';
import { nav } from './modules/nav.js';
import { buttons } from './modules/buttons.js';
import { forms } from './modules/forms.js';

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
        const counter3 = document.querySelector(".counter-3");
        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 10; j++) {
                const div = document.createElement("div");
                div.className = "num";
                div.textContent = j;
                counter3.appendChild(div);
            }
        }
        const finalDiv = document.createElement("div");
        finalDiv.className = "num";
        finalDiv.textContent = "0";
        counter3.appendChild(finalDiv);
        function animate(counter, duration, delay = 0) {
            const numHeight = counter.querySelector(".num").clientHeight;
            const totalDistance =
                (counter.querySelectorAll(".num").length - 1) * numHeight;
            gsap.to(counter, {
                y: -totalDistance,
                duration: duration / 2, 
                delay: delay / 2,
                ease: "power2.inOut",
            });
        }
        animate(counter3, 2.5); 
        animate(document.querySelector(".counter-2"), 3); 
        animate(document.querySelector(".counter-1"), 1, 2); 
        // Stagger the numbers odometer
        gsap.to(".digit", {
            top: "-150px",
            stagger: {
                amount: 0.09,
            },
            delay: 1.5,
            duration: 1, 
            ease: "power4.inOut",
        });
        // Move the number container up
        gsap.to(".counter", {
            top: '0%',
            duration: 2, 
            delay: 0,
            ease: "power2.inOut",
        });
        // Swipe da loader up
        gsap.to(".loader", {
            scaleY: 0,
            duration: 2, 
            delay: 2,
            ease: "power4.out",
            onComplete: function () {
                lenis.start();
            },
        });
        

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
    buttons();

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

    $('body').removeClass('body-menu-opened');
    $('.main-nav').removeClass('menu-opened');
    
    $('.nav-holder').removeClass('nav-change');
    $('.nav-holder').removeClass('nav-show');
    $('.nav-holder').removeClass('nav-hide');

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
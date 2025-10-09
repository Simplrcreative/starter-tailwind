export function nav(event) {
      
        var isMenuClosing = false;

        $('.menu-opener, .nav-overlay').click(function(){
            //tl.reversed(!tl.reversed());

            $('.main-nav').toggleClass('menu-opened');
            $('body').toggleClass('body-menu-opened');
            // Toggle data-lenis-prevent attribute on .nav-holder element
            $('.nav-holder').attr('data-lenis-prevent', function(_, value) {
                return value === 'true' ? 'false' : 'true';
            });

            // Toggle overflow-hidden class with delay
            if ($('body').hasClass('overflow-hidden') && !isMenuClosing) {
                isMenuClosing = true;
                setTimeout(() => {
                    $('body').removeClass('overflow-hidden');
                    isMenuClosing = false;
                }, 1500);
            } else {
                $('body').addClass('overflow-hidden');
            }
        });

        ScrollTrigger.create({
            trigger: "body",
            start: "50px top",
            endTrigger:'body',
            end: "99999px top",
            //markers:true,
            toggleClass: {
                targets: '.nav-holder',
                className: 'nav-change',
            },
        });


        // Get the .nav-holder element
        const nav = document.querySelector('.nav-holder');
        // Set a variable with the initial height of the element
        let navHeight = nav.offsetHeight;
        // Set the --nav-height-d CSS variable on the HTML element
        document.documentElement.style.setProperty('--nav-height-d', navHeight + 'px');
        
        // Update the variable on browser resize
        window.addEventListener('resize', () => {
            navHeight = nav.offsetHeight;
            document.documentElement.style.setProperty('--nav-height-d', navHeight + 'px');
        });
        
        /* Hide Header Nav on on scroll down */
        var lastScrollTop = 0;
        $(window).scroll(function(event) {
            var st = $(this).scrollTop();
            if (st > lastScrollTop) {
                // scrolling down
                $('.nav-holder').addClass('nav-hide').removeClass('nav-show');
                $('.secondary-nav').addClass('nav-hide').removeClass('nav-show');
            } else {
                // scrolling up
                $('.nav-holder').removeClass('nav-hide').addClass('nav-show');
                $('.secondary-nav').removeClass('nav-hide').addClass('nav-show');
            }
            lastScrollTop = st;
        });         
}

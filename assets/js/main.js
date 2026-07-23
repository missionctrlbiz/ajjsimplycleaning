/*
 *
 * JS Script
 * @ThemeEaster
 */

(function ($) {
    "use strict";

    /* ======= Preloader ======= */
    $(window).on('load', function () {
        $('body').addClass('loaded');
    });

    $(document).ready(function () {

        /* ======= Header ======= */
        var primaryHeader = $('.primary-header'),
            headerClone = primaryHeader.clone();
        $('.header').after('<div class="sticky-header"></div>');
        $('.sticky-header').html(headerClone);
        var headerSelector = document.querySelector(".sticky-header");
        var triggerPoint = $('.header').height();
        var yOffset = 0;

        $(window).on('scroll', function () {
            yOffset = $(window).scrollTop();
            if (yOffset >= triggerPoint) {
                $('.sticky-header').addClass('sticky-fixed-top');
            } else {
                $('.sticky-header').removeClass('sticky-fixed-top');
            }
        });

        if ($('.primary-header').length) {
            $('.header .primary-header .burger-menu').on("click", function () {
                $(this).toggleClass('menu-open');
                $('.header .header-menu-wrap').slideToggle(300);
            });

            $('.sticky-header .primary-header .burger-menu').on("click", function () {
                $(this).toggleClass('menu-open');
                $('.sticky-header .header-menu-wrap').slideToggle(300);
            });
        }

        $('.header-menu-wrap ul li:has(ul)').each(function () {
            $(this).append('<span class="dropdown-plus"></span>');
            $(this).addClass('dropdown_menu');
        });

        $('.header-menu-wrap .dropdown-plus').on("click", function () {
            $(this).prev('ul').slideToggle(300);
            $(this, ).toggleClass('dropdown-open');
            $('.header-menu-wrap ul li:has(ul)').toggleClass('dropdown-open');
        });

        $('.header-menu-wrap .dropdown_menu a').append('<span></span>');

        // Responsive Classes
        function responsiveClasses() {
            var body = $('body');
            if ($(window).width() < 992) {
                body.removeClass('viewport-lg');
                body.addClass('viewport-sm');
            } else {
                body.removeClass('viewport-sm');
                body.addClass('viewport-lg');
            }
        }

        // Transparent Header
        function transparentHeader() {
            if ($('body').hasClass('header-3')) {
                var stickyHeader = $('.header-3 .header .header-logo'),
                    stickyHeaderLogo = stickyHeader.data('sticky-logo');
                if ('' != stickyHeaderLogo) {
                    $(".header-3 .sticky-header .header-logo img").attr('src', stickyHeaderLogo);
                }
            }
            var header = $('.header.header-three'),
                headerHeight = header.height(),
                pageHeader = $('.page-header');
            pageHeader.css('padding-top', headerHeight + 'px');
        }

        //responsiveClasses();
        $(window).on("resize", function () {
            responsiveClasses();
            transparentHeader();
        }).resize();

        /* ========== Popup Search Box ========== */
        $(function () {
            $('#dl-popup-search-box').removeClass('toggled');

            $('.dl-search-icon').on('click', function (e) {
                e.stopPropagation();
                $('#dl-popup-search-box').toggleClass('toggled');
                $("#popup-search").focus();
            });

            $('#dl-popup-search-box input').on('click', function (e) {
                e.stopPropagation();
            });

            $('#dl-popup-search-box, body').on('click', function () {
                $('#dl-popup-search-box').removeClass('toggled');
            });
        });

        // Header BTN Effect
        $('.header-btn').on('mouseenter', function (e) {
            var parentOffset = $(this).offset(),
                relX = e.pageX - parentOffset.left,
                relY = e.pageY - parentOffset.top;
            $(this).find('span').css({
                top: relY,
                left: relX
            })
        }).on('mouseout', function (e) {
            var parentOffset = $(this).offset(),
                relX = e.pageX - parentOffset.left,
                relY = e.pageY - parentOffset.top;
            $(this).find('span').css({
                top: relY,
                left: relX
            })
        });

        /* Smooth Scrolling */
        $('a[href*="#"]').smoothscroll({
            duration: 400
        });

        /* Scroll to Top */
        var scrollTop = $("#scroll-top");
        $(window).on('scroll', function () {
            var topPos = $(this).scrollTop();
            if (topPos > 100) {
                $('#scrollup').removeClass('hide');
                $('#scrollup').addClass('show');

            } else {
                $('#scrollup').removeClass('show');
                $('#scrollup').addClass('hide');
            }
        });

        /* Click event to scroll to top */
        $(scrollTop).on("click", function () {
            $('html, body').animate({
                scrollTop: 0
            }, 800);
            return false;
        });

        /* ======= Main Slider ======= */
        $('#main-slider').on('init', function (e, slick) {
            var $firstAnimatingElements = $('div.single-slide:first-child').find('[data-animation]');
            doAnimations($firstAnimatingElements);
        });
        $('#main-slider').on('beforeChange', function (e, slick, currentSlide, nextSlide) {
            var $animatingElements = $('div.single-slide[data-slick-index="' + nextSlide + '"]').find('[data-animation]');
            doAnimations($animatingElements);
        });
        $('#main-slider').slick({
            autoplay: true,
            autoplaySpeed: 10000,
            dots: true,
            fade: true,
            prevArrow: '<div class="slick-prev"><i class="fa fa-chevron-left"></i></div>',
            nextArrow: '<div class="slick-next"><i class="fa fa-chevron-right"></i></div>'
        });

        function doAnimations(elements) {
            var animationEndEvents = 'webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend';
            elements.each(function () {
                var $this = $(this);
                var $animationDelay = $this.data('delay');
                var $animationType = 'animated ' + $this.data('animation');
                $this.css({
                    'animation-delay': $animationDelay,
                    '-webkit-animation-delay': $animationDelay
                });
                $this.addClass($animationType).one(animationEndEvents, function () {
                    $this.removeClass($animationType);
                });
            });
        }

        /* ======= Button Effect ======= */
        $('.default-btn').on('mouseenter', function (e) {
            var parentOffset = $(this).offset(),
                relX = e.pageX - parentOffset.left,
                relY = e.pageY - parentOffset.top;
            $(this).find('span').css({
                top: relY,
                left: relX
            })
        }).on('mouseout', function (e) {
            var parentOffset = $(this).offset(),
                relX = e.pageX - parentOffset.left,
                relY = e.pageY - parentOffset.top;
            $(this).find('span').css({
                top: relY,
                left: relX
            })
        });

        /* ======= Odometer ======= */
        $('.odometer').waypoint(
            function () {
                var odo = $(".odometer");
                odo.each(function () {
                    var countNumber = $(this).attr("data-count");
                    $(this).html(countNumber);
                });
            }, {
                offset: "80%",
                triggerOnce: true
            }
        );
        
        /* ======= CurrentYear ======= */
        var currentYear = new Date().getFullYear();
        $('#currentYear').append(currentYear);

        /* ======= WOW Active ======= */
        new WOW().init();

        $('select').niceSelect();

        /* ======= Lightbox Active ======= */
        $('.popup-video').magnificPopup({
            disableOn: 700,
            type: 'iframe',
            mainClass: 'mfp-fade',
            removalDelay: 160,
            preloader: false,
            fixedContentPos: false
        });

        // Gallery Popup
        $('.popup-gallery').magnificPopup({
            delegate: '.popup-img',
            type: 'image',
            closeOnContentClick: false,
            closeBtnInside: false,
            mainClass: 'mfp-with-zoom mfp-img-mobile',
            image: {
                verticalFit: true,
                titleSrc: function (item) {
                    return item.el.attr('title') + ' &middot; <a class="image-source-link" href="' + item.el.attr('data-source') + '" target="_blank">image source</a>';
                }
            },
            gallery: {
                enabled: true
            },
            zoom: {
                enabled: true,
                duration: 300, // don't foget to change the duration also in CSS
                opener: function (element) {
                    return element.find('img');
                }
            }
        });

        // Single Image
        $('.img-popup').magnificPopup({
            type: 'image',
            closeOnContentClick: true,
            mainClass: 'mfp-img-mobile',
            image: {
                verticalFit: true
            }

        });

        /* ======= Services ======= */
        $('.service-carousel').slick({
            autoplay: true,
            autoplaySpeed: 2500,
            speed: 600,
            slidesToShow: 2,
            slidesToScroll: 1,
            prevArrow: '<i class="ti-arrow-left left"></i>',
            nextArrow: '<i class="ti-arrow-right right"></i>',
            infinite: true,
            dots: true,
            pauseOnFocus: false,
            pauseOnHover: true,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1
                    }
            },
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
            },
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
            }
        ]
        });

        /* ======= Projects ======= */
        $('.project-carousel').slick({
            autoplay: true,
            autoplaySpeed: 2500,
            speed: 600,
            slidesToShow: 5,
            slidesToScroll: 1,
            prevArrow: '<i class="ti-arrow-left left"></i>',
            nextArrow: '<i class="ti-arrow-right right"></i>',
            infinite: true,
            dots: true,
            pauseOnFocus: false,
            pauseOnHover: true,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 3,
                    }
            },
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2
                    }
            },
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
            }
        ]
        });

        /* ======= YT Player ======= */
        $("#video-bg").YTPlayer();

        /* ======= Testimonials ======= */
        $('.testimonials-carousel').slick({
            dots: true,
            infinite: false,
            speed: 300,
            slidesToShow: 2,
            slidesToScroll: 2,
            prevArrow: '<i class="ti-arrow-left left"></i>',
            nextArrow: '<i class="ti-arrow-right right"></i>',
            infinite: true,
            dots: true,
            pauseOnFocus: false,
            pauseOnHover: true,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                    }
            },
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                    }
            },
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
            }
        ]
        });

        /* ======= Project Details ======= */
        $('.project-details-carousel').slick({
            dots: true,
            infinite: false,
            speed: 300,
            slidesToShow: 1,
            slidesToScroll: 1,
            prevArrow: '<i class="ti-arrow-left left"></i>',
            nextArrow: '<i class="ti-arrow-right right"></i>',
            infinite: true,
            dots: false,
            pauseOnFocus: false,
            pauseOnHover: true,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                    }
            },
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                    }
            },
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
            }
        ]
        });

        /* ======= Simple Parralax ======= */
        var bgBack = document.getElementsByClassName('img-2');
        var bgFront = document.getElementsByClassName('img-1');
        var bgRight = document.getElementsByClassName('bg-right');
        var bgBottom = document.getElementsByClassName('bg-bottom');
        var bgCenter = document.getElementsByClassName('bg-center');
        new simpleParallax(bgBack, {
            overflow: true,
            orientation: 'right',
            maxTransition: 70
        });

        new simpleParallax(bgFront, {
            overflow: true,
            orientation: 'down',
            maxTransition: 70
        });
        new simpleParallax(bgRight, {
            overflow: true,
            orientation: 'right',
            maxTransition: 70
        });
        new simpleParallax(bgBottom, {
            overflow: true,
            orientation: 'bottom',
            maxTransition: 70
        });
        new simpleParallax(bgCenter, {
            overflow: true,
            orientation: 'left',
            maxTransition: 70
        });

        /* ======= Faq Accordion ======= */
        $('.collapse').on('shown.bs.collapse', function () {
            $(".collapse.show").parent().addClass('active-acc');
        });
        $('.collapse').on('hidden.bs.collapse', function () {
            $(".collapse").parent().removeClass('active-acc');
        });

        /* ======= MAILCHIMP ======= */
        if ($('.subscribe_form').length > 0) {
            /*  MAILCHIMP  */
            $('.subscribe_form').ajaxChimp({
                language: 'es',
                callback: mailchimpCallback,
                url: "//alexatheme.us14.list-manage.com/subscribe/post?u=48e55a88ece7641124b31a029&amp;id=361ec5b369"
            });
        }

        function mailchimpCallback(resp) {
            if (resp.result === 'success') {
                $('#subscribe-result').addClass('subs-result');
                $('.subscription-success').text(resp.msg).fadeIn();
                $('.subscription-error').fadeOut();

            } else if (resp.result === 'error') {
                $('#subscribe-result').addClass('subs-result');
                $('.subscription-error').text(resp.msg).fadeIn();
            }
        }
        $.ajaxChimp.translations.es = {
            'submit': 'Submitting...',
            0: 'We have sent you a confirmation email',
            1: 'Please enter your email',
            2: 'An email address must contain a single @',
            3: 'The domain portion of the email address is invalid (the portion after the @: )',
            4: 'The username portion of the email address is invalid (the portion before the @: )',
            5: 'This email address looks fake or invalid. Please enter a real email address'
        };
    });


    /* ======================================================================
       AJJ Animations — word-by-word reveal, scroll observer, logo glimmer,
       floating chat launcher. Pattern inspired by kinzocleaning.co.uk; all
       code is original and built on top of the existing WOW.js + animate.css
       stack so the page degrades gracefully when JS is disabled.
       ====================================================================== */
    $(function () {

        // --- 1. splitWords: wrap each whitespace-separated token in a <span class="word">.
        // Recursively walks into structural child elements (a, p, headings, div, etc.)
        // but does NOT recurse into <span> — those are always styled wrappers
        // (badges, tags, labels) that need to keep their layout intact.
        function splitWords(el) {
            if (!el || el.dataset.wordSplit === 'done') return;
            if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
            // Walk children first (depth-first) so links/etc get split too.
            // Skip <span> descendants: they're styled wrappers (badges, icons)
            // and their inner text shouldn't become animated .word spans.
            Array.prototype.slice.call(el.childNodes).forEach(function (node) {
                if (node.nodeType === 1 && node.tagName !== 'SPAN') {
                    splitWords(node);
                }
            });
            // Now wrap text nodes at this level.
            var replacements = [];
            var hadChild = false;
            Array.prototype.forEach.call(el.childNodes, function (node) {
                hadChild = true;
                if (node.nodeType === 3) { // text node
                    var tokens = node.textContent.split(/(\s+)/);
                    tokens.forEach(function (tok) {
                        if (!tok) return;
                        if (/^\s+$/.test(tok)) {
                            replacements.push(document.createTextNode(tok));
                        } else {
                            var span = document.createElement('span');
                            span.className = 'word';
                            span.textContent = tok;
                            replacements.push(span);
                        }
                    });
                } else {
                    replacements.push(node);
                }
            });
            if (hadChild) {
                el.innerHTML = '';
                replacements.forEach(function (n) { el.appendChild(n); });
            }
            el.dataset.wordSplit = 'done';
        }

        // --- 2. markForReveal: add word-reveal + variant class, split words.
        function markForReveal(selector, variant) {
            var nodes = document.querySelectorAll(selector);
            Array.prototype.forEach.call(nodes, function (el) {
                if (el.dataset.wordSplit === 'done') return;
                el.classList.add('word-reveal');
                if (variant) el.classList.add(variant);
                splitWords(el);
            });
            return nodes;
        }

        // --- 3. Auto-mark headings & captions across the page.
        // Architectural approach: mark every <h2>/<h3> inside main content
        // sections, but explicitly skip <footer> chrome and the header nav.
        // Hero slider big gets fade-left, small/medium get fade-right.
        document.querySelectorAll('h2, h3').forEach(function (h) {
            // Skip anything inside <footer>, <header>, or <nav>
            if (h.closest('footer, header, nav, .top-bar, .header-menu-wrap')) return;
            // Skip if already marked (idempotent)
            if (h.classList.contains('word-reveal')) return;
            h.classList.add('word-reveal', 'word-fade-up');
            splitWords(h);
        });

        // Hero slider captions — only on index.html (guarded by existence)
        if (document.querySelector('.dl-slider')) {
            // Big caption = fade-left (kinzo pattern), medium = fade-right
            markForReveal('.dl-caption.big [data-animation]', 'word-fade-left');
            markForReveal('.dl-caption.medium [data-animation]', 'word-fade-right');
            // Small caption = description-reveal (supplementary)
            document.querySelectorAll('.dl-caption.small [data-animation]').forEach(function (el) {
                el.classList.add('description-reveal');
            });
        }

        // Description / subheading supplementary reveals inside section-headings
        document.querySelectorAll('.section-heading p').forEach(function (el) {
            el.classList.add('description-reveal');
        });
        // Card body descriptions, list items, and feature paragraphs
        document.querySelectorAll('.service-card p, .project-inner p, .testi-inner p, .feature-item p, .about-content > p, .booking-form .form-heading').forEach(function (el) {
            el.classList.add('description-reveal');
        });

        // exp-box: fade-in as a unit (year + tagline + location together).
        document.querySelectorAll('.exp-box').forEach(function (el) {
            el.classList.add('reveal-on-scroll');
        });

        // Page-header and footer columns: animate via reveal-on-scroll.
        // We deliberately do NOT mark .top-bar-inner, .header-menu-wrap, or
        // .header-right children — those live inside the sticky-header clone
        // which has its own slide-in transform animation, and marking them
        // causes an animation fight that makes the buttons flash.
        document.querySelectorAll('.page-header').forEach(function (el) {
            el.classList.add('reveal-on-scroll');
        });
        document.querySelectorAll('.footer-item').forEach(function (el) {
            el.classList.add('reveal-on-scroll');
        });
        // Footer column headings get word-by-word too (light touch — already skipped by h3 rule since they're in footer)
        document.querySelectorAll('.footer-item h3').forEach(function (el) {
            // Override the footer skip for column titles so they animate.
            el.classList.add('word-reveal', 'word-fade-up');
            splitWords(el);
        });

        // --- 4. IntersectionObserver: trigger is-visible on every reveal element.
        // Animations replay every time the element enters the viewport, so
        // scrolling down and back up feels consistent. We DO NOT unobserve:
        // the observer stays attached for the lifetime of the page.
        if ('IntersectionObserver' in window) {
            var revealObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    var el = entry.target;
                    if (entry.isIntersecting) {
                        // Reset + force reflow so the CSS transition replays
                        // cleanly on every entry.
                        el.classList.remove('is-visible');
                        void el.offsetWidth;
                        el.classList.add('is-visible');
                    } else {
                        // Drop the class so the next entry will re-trigger.
                        el.classList.remove('is-visible');
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

            document.querySelectorAll(
                '.word-reveal, .description-reveal, .subheading-reveal, .reveal-on-scroll, .reveal-on-scroll-in'
            ).forEach(function (el) { revealObserver.observe(el); });
        } else {
            // Fallback: just show everything
            document.querySelectorAll(
                '.word-reveal, .description-reveal, .subheading-reveal, .reveal-on-scroll, .reveal-on-scroll-in'
            ).forEach(function (el) { el.classList.add('is-visible'); });
        }

        // --- 5. Logo glimmer: shimmer on hover + every 5s intermittently.
        function logoGlimmer() {
            var link = document.querySelector('.header-logo a');
            if (!link) return;
            link.classList.remove('is-glimmering');
            // Force reflow so the animation can replay on rapid retriggers
            void link.offsetWidth;
            link.classList.add('is-glimmering');
            setTimeout(function () { link.classList.remove('is-glimmering'); }, 1300);
        }
        // Kick off after a short delay so it doesn't fight page-load animations
        setTimeout(function () {
            logoGlimmer();
            setInterval(logoGlimmer, 5000);
        }, 1800);

        // --- 6. Floating chat launcher: clicking it releases 3 circles above.
        var launcher = document.querySelector('.chat-launcher');
        var circles  = document.querySelector('.chat-circles');
        if (launcher && circles) {
            var toggleCircles = function () {
                circles.classList.toggle('is-open');
                launcher.classList.remove('is-pulsing');
            };

            launcher.addEventListener('click', function (e) {
                e.stopPropagation();
                toggleCircles();
            });
            launcher.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCircles();
                }
            });
            document.addEventListener('click', function (e) {
                if (!circles.contains(e.target) && !launcher.contains(e.target)) {
                    circles.classList.remove('is-open');
                }
            });
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') circles.classList.remove('is-open');
            });
            // Gentle pulse until the user interacts once
            launcher.classList.add('is-pulsing');
        }

        // --- 7. Before/After comparison slider.
        // Markup pattern (server-rendered):
        //   <div class="ba-slider" data-ba-before="..." data-ba-after="..." data-ba-start="50">
        //     <img class="ba-before" src="..." alt="Before">
        //     <img class="ba-after"  src="..." alt="After">
        //     <div class="ba-handle"></div>
        //     <div class="ba-label ba-label-before">Before</div>
        //     <div class="ba-label ba-label-after">After</div>
        //   </div>
        document.querySelectorAll('.ba-slider').forEach(function (slider) {
            var after = slider.querySelector('.ba-after');
            var handle = slider.querySelector('.ba-handle');
            if (!after || !handle) return;

            var dragging = false;
            var percent = parseFloat(slider.dataset.baStart || '50');
            applyPercent(percent);

            function applyPercent(p) {
                percent = Math.max(0, Math.min(100, p));
                after.style.clipPath = 'inset(0 0 0 ' + percent + '%)';
                handle.style.left = percent + '%';
            }

            function pointerXToPercent(clientX) {
                var rect = slider.getBoundingClientRect();
                return ((clientX - rect.left) / rect.width) * 100;
            }

            slider.addEventListener('mousedown', function (e) {
                dragging = true;
                applyPercent(pointerXToPercent(e.clientX));
                e.preventDefault();
            });
            document.addEventListener('mousemove', function (e) {
                if (!dragging) return;
                applyPercent(pointerXToPercent(e.clientX));
            });
            document.addEventListener('mouseup', function () { dragging = false; });

            slider.addEventListener('touchstart', function (e) {
                dragging = true;
                applyPercent(pointerXToPercent(e.touches[0].clientX));
            }, { passive: true });
            slider.addEventListener('touchmove', function (e) {
                if (!dragging) return;
                applyPercent(pointerXToPercent(e.touches[0].clientX));
            }, { passive: true });
            slider.addEventListener('touchend', function () { dragging = false; });

            // Keyboard accessibility
            slider.setAttribute('tabindex', '0');
            slider.setAttribute('role', 'slider');
            slider.setAttribute('aria-label', slider.dataset.baLabel || 'Before and after comparison');
            slider.setAttribute('aria-valuemin', '0');
            slider.setAttribute('aria-valuemax', '100');
            slider.setAttribute('aria-valuenow', String(Math.round(percent)));
            slider.addEventListener('keydown', function (e) {
                var step = e.shiftKey ? 10 : 2;
                if (e.key === 'ArrowLeft')  { applyPercent(percent - step); slider.setAttribute('aria-valuenow', String(Math.round(percent))); }
                if (e.key === 'ArrowRight') { applyPercent(percent + step); slider.setAttribute('aria-valuenow', String(Math.round(percent))); }
            });
        });

    });


})(jQuery);

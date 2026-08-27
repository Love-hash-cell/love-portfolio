/* =========================================================
   TYPED.JS ANIMATION
   Displays different professional roles in the hero section.
========================================================= */

const typed = new Typed("#typed-text", {

    // Professional roles displayed one after another
    strings: [
        "Software Developer",
        "Full Stack Developer",
        "AI/ML Enthusiast",
        "Python Developer"
    ],

    // Typing speed in milliseconds
    typeSpeed: 70,

    // Speed at which text disappears
    backSpeed: 45,

    // Time before the text starts deleting
    backDelay: 1400,

    // Continue the animation forever
    loop: true,

    // Show cursor
    showCursor: true,

    // Cursor character
    cursorChar: "|"

});



/* =========================================================
   MOBILE NAVIGATION
   Opens and closes the mobile menu.
========================================================= */

// Get the mobile menu button
const menuBtn = document.getElementById("menu-btn");

// Get the mobile navigation menu
const mobileMenu = document.getElementById("mobile-menu");


// Toggle mobile menu when hamburger is clicked
menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("hidden");

});



/* =========================================================
   CLOSE MOBILE MENU AFTER CLICKING A LINK
========================================================= */

// Select all mobile navigation links
const mobileLinks = document.querySelectorAll(".mobile-link");


// Close menu after selecting a section
mobileLinks.forEach((link) => {

    link.addEventListener("click", () => {

        mobileMenu.classList.add("hidden");

    });

});



/* =========================================================
   SCROLL REVEAL ANIMATION
   Elements become visible when they enter the viewport.
========================================================= */

// Select all elements having the "reveal" class
const revealElements = document.querySelectorAll(".reveal");


// IntersectionObserver watches when elements appear
const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            // If element is visible on screen
            if (entry.isIntersecting) {

                // Add "show" class
                entry.target.classList.add("show");

                // Stop observing once animation has happened
                observer.unobserve(entry.target);

            }

        });

    },

    {
        // Start animation when approximately 10% is visible
        threshold: 0.1
    }

);


// Start observing every reveal element
revealElements.forEach((element) => {

    observer.observe(element);

});



/* =========================================================
   ACTIVE NAVIGATION LINK
   Highlights the navigation item according to
   the section currently visible.
========================================================= */

// Select all sections that have IDs
const sections = document.querySelectorAll("section[id]");

// Select desktop navigation links
const navLinks = document.querySelectorAll(".nav-link");


// Observe sections as they enter the viewport
const sectionObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                // Current section ID
                const currentSection = entry.target.getAttribute("id");


                // Remove active class from every link
                navLinks.forEach((link) => {

                    link.classList.remove("active");

                });


                // Add active class to matching navigation link
                const activeLink = document.querySelector(
                    `.nav-link[href="#${currentSection}"]`
                );


                if (activeLink) {

                    activeLink.classList.add("active");

                }

            }

        });

    },

    {
        // Section becomes active when 35% is visible
        threshold: 0.35
    }

);


// Start observing sections
sections.forEach((section) => {

    sectionObserver.observe(section);

});

/* HOSTEL BITES - JAVASCRIPT */

// Mobile navigation
function toggleMenu() {
    const navbar = document.getElementById("navbar");
    navbar.classList.toggle("show");
}

// Slide food menu
function slideMenu(menuId, direction) {

    const menu = document.getElementById(menuId);

    menu.scrollBy({
        left: direction * 300,
        behavior: "smooth"
    });

}

// See More and Show Less
function showMore(id, button) {

    const section = document.getElementById(id);

    if (section.hidden) {

        section.hidden = false;
        button.innerHTML = "Show Less −";

    } else {

        section.hidden = true;
        button.innerHTML = "See More +";

    }

}

// Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("formMessage").innerHTML =
            "Thank you! Your message has been received in this demo.";

        contactForm.reset();

    });

}

// Everything on this file runs on every page.
// Each part checks that its buttons actually exist first, so the pages that
// dont have that feature just skip over it instead of throwing an error.


// ===== Dark mode and light mode toggle =====

const themeToggle = document.getElementById("theme-toggle"); //finds the sun/moon button in my nav bar

function applyTheme(theme) { //puts the theme on the page and updates the button icon
    document.documentElement.setAttribute("data-theme", theme); //puts data-theme="dark" or "light" on the <html> tag, which is what my css is watching for
    if (themeToggle) { //only touch the button if this page actually has one
        themeToggle.textContent = theme === "dark" ? "☀" : "☾"; //shows the opposite icon, because that is what clicking it will change to
        themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode"); //tells screen readers what the button does
    }
}

//The theme itself was already set by the small script in the <head> so the page
//doesnt flash white first. Here i just make sure the icon matches it.
applyTheme(document.documentElement.getAttribute("data-theme") || "light");

if (themeToggle) {
    themeToggle.addEventListener("click", () => { //runs every time i click the button
        const current = document.documentElement.getAttribute("data-theme"); //reads whichever theme is on right now
        const next = current === "dark" ? "light" : "dark"; //flips it to the other one
        applyTheme(next);
        localStorage.setItem("theme", next); //saves the choice in the browser so it stays that way next visit
    });
}


// ===== Back to top button =====

const backToTop = document.getElementById("back-to-top"); //finds the round arrow button

if (backToTop) {
    window.addEventListener("scroll", () => { //runs whenever the page is scrolled
        if (window.scrollY > 400) { //only once i am 400px down the page
            backToTop.classList.add("is-visible"); //adding this class is what fades it in
        } else {
            backToTop.classList.remove("is-visible"); //near the top it fades back out
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" }); //glides back up instead of jumping
    });
}


// ===== Footer year =====

const yearSpan = document.getElementById("year"); //finds the year inside my footer

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear(); //fills in whatever the current year is so i never have to update it by hand
}


// ===== Copy my email =====

const copyButton = document.getElementById("copy-email"); //finds the copy email button on my about page

if (copyButton) {
    copyButton.addEventListener("click", () => {
        const email = copyButton.dataset.email; //reads the address out of the data-email attribute on the button

        navigator.clipboard.writeText(email).then(() => { //puts it on the clipboard, this bit runs once that worked
            const original = copyButton.textContent; //remembers what the button said
            copyButton.textContent = "Copied!"; //shows that it worked
            copyButton.classList.add("is-copied");

            setTimeout(() => { //after 1.5 seconds put the button back to normal
                copyButton.textContent = original;
                copyButton.classList.remove("is-copied");
            }, 1500);
        }).catch(() => { //if the browser blocked the clipboard, at least show the address
            copyButton.textContent = email;
        });
    });
}


// ===== Certificate lightbox =====

const certificateLink = document.querySelector(".certificate-image a"); //the small certificate picture on my about page
const lightbox = document.getElementById("lightbox"); //the dark overlay that covers the screen
const lightboxImg = document.getElementById("lightbox-img"); //the big picture inside the overlay
const lightboxClose = document.getElementById("lightbox-close"); //the X button

function closeLightbox() {
    if (lightbox) {
        lightbox.hidden = true; //hides the overlay again
        document.body.classList.remove("no-scroll"); //lets the page scroll normally again
    }
}

if (certificateLink && lightbox && lightboxImg) {
    certificateLink.addEventListener("click", (event) => {
        event.preventDefault(); //stops the link opening the image in a new tab, i want my overlay instead
        lightboxImg.src = certificateLink.getAttribute("href"); //loads the full size picture
        lightboxImg.alt = certificateLink.querySelector("img").alt; //reuses the description from the small picture
        lightbox.hidden = false; //shows the overlay
        document.body.classList.add("no-scroll"); //stops the page behind from scrolling
        if (lightboxClose) {
            lightboxClose.focus(); //moves the keyboard onto the close button
        }
    });

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) { //only when i click the dark area and not the picture itself
            closeLightbox();
        }
    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") { //pressing escape closes it too
            closeLightbox();
        }
    });
}


// ===== Project filter buttons =====

const filterButtons = document.querySelectorAll(".filter-button"); //all of the All / Web / Computer Vision / NLP buttons
const projectCards = document.querySelectorAll(".project-card"); //every project card in my grid

if (filterButtons.length > 0) {
    filterButtons.forEach((button) => { //goes through each button one at a time
        button.addEventListener("click", () => {
            const filter = button.dataset.filter; //reads which category this button is for

            filterButtons.forEach((other) => other.classList.remove("active")); //clears the highlight off all of them
            button.classList.add("active"); //then highlights only the one i clicked

            projectCards.forEach((card) => { //now go through every project card
                const categories = (card.dataset.category || "").split(" "); //a card can belong to more than one, like my capstone which is web and computer vision
                const show = filter === "all" || categories.includes(filter); //show it if i picked All, or if this card is in that category
                card.classList.toggle("is-hidden", !show); //adding is-hidden is what makes it disappear
            });
        });
    });
}

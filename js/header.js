/* =============================
    PAGE TITLE
============================= */

const title = "Kazu";
const currentPage = window.location.pathname.split("/").pop();

let page;
switch (currentPage) {
    case "index.html":
    case "":
        page = "Home";
        break;
    case "writing_systems.html":
        page = "Writing Systems";
        break;
    case "practice.html":
        page = "Practice";
        break;
    case "about.html":
        page = "About";
        break;
    default:
        page = "Practising";
}

document.title = `${title} / ${page}`;

/* =============================
    PAGE ICON
============================= */

const iconPath = "images/192x192.png";
const html = `<link rel="icon" type="image/x-icon" href="${iconPath}" sizes="192x192">`;

document.head.insertAdjacentHTML("beforeend", html);

/* =============================
    HEADER AND NAVIGATION BAR
============================= */

fetch("components/header.html")
    .then(response => response.text())
    .then(data => {
        const headerContainer = document.getElementById("header-container");
        if (headerContainer != null)
            headerContainer.innerHTML = data;
        else
            return;

        document.querySelectorAll(".navbar a").forEach(link => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("active");
            } else if (link.getAttribute("href") === "index.html" && currentPage === "") {
                link.classList.add("active");
            }
        });
    })
    .catch(error => {
        console.error("Error loading navigation:", error);
    });
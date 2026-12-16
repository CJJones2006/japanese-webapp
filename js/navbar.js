fetch("components/navbar.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("navbar-container").innerHTML = data;

        // Get the current page's filename
        const currentPage = window.location.pathname.split("/").pop();

        // Find the matching navigation link
        document.querySelectorAll(".navbar a").forEach(link => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("active");
            }
        });
    })
    .catch(error => {
        console.error("Error loading navigation:", error);
    });
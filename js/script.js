function showTab(tabName, button) {
    const panels = document.querySelectorAll(".tab-panel");
    panels.forEach(panel => {
        panel.classList.remove("active");
    });

    const buttons = document.querySelectorAll(".tab-button");
    buttons.forEach(button => {
        button.classList.remove("active");
    });

    document.getElementById(tabName).classList.add("active");
    button.classList.add("active");

    history.replaceState(null, "", "#" + tabName);
}

document.addEventListener("DOMContentLoaded", function() {
    const tabName = window.location.hash.substring(1);

    const button = document.querySelector(
        `.tab-button[onclick*="${tabName}"]`
    );

    if (button) {
        showTab(tabName, button);
    }
});
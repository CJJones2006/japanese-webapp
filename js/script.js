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
}
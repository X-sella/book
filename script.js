/* ===== TOC TOGGLE FUNCTION ===== */
document.addEventListener("DOMContentLoaded", () => {
    const toggles = document.querySelectorAll(".toc-toggle");

    toggles.forEach(btn => {
        btn.addEventListener("click", () => {
            const list = btn.nextElementSibling;
            if (list.style.display === "block") {
                list.style.display = "none";
            } else {
                list.style.display = "block";
            }
        });
    });

    /* ===== CODE EDITOR RUN BUTTON ===== */
    const runButtons = document.querySelectorAll(".editor button");

    runButtons.forEach(button => {
        button.addEventListener("click", () => {
            const textarea = button.previousElementSibling;
            const code = textarea.value;

            // Create a sandboxed iframe to run the code
            const iframe = document.createElement("iframe");
            iframe.style.width = "100%";
            iframe.style.height = "300px";
            iframe.style.border = "1px solid #ddd";

            // Clear old iframe (if exists)
            const existing = button.parentElement.querySelector("iframe");
            if (existing) existing.remove();

            button.parentElement.appendChild(iframe);

            // Write code into iframe
            iframe.contentWindow.document.open();
            iframe.contentWindow.document.write(code);
            iframe.contentWindow.document.close();
        });
    });
});
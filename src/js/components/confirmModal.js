export function showConfirm({
    title = "Confirm action",
    message = "Are you sure you want to continue?",
    confirmText = "Confirm",
    cancelText = "Cancel"
} = {}) {

    return new Promise(function (resolve) {

        const overlay = document.createElement("div");
        overlay.className = "fs-confirm-overlay";

        overlay.innerHTML = `
            <div class="fs-confirm-modal" role="dialog"
                 aria-modal="true">

                <div class="fs-confirm-icon">
                    !
                </div>

                <h2 class="fs-confirm-title"></h2>

                <p class="fs-confirm-message"></p>

                <div class="fs-confirm-actions">
                    <button class="fs-confirm-cancel"></button>
                    <button class="fs-confirm-submit"></button>
                </div>

            </div>
        `;

        overlay.querySelector(".fs-confirm-title").textContent = title;
        overlay.querySelector(".fs-confirm-message").textContent = message;
        overlay.querySelector(".fs-confirm-cancel").textContent = cancelText;
        overlay.querySelector(".fs-confirm-submit").textContent = confirmText;

        document.body.appendChild(overlay);

        function closeModal(result) {
            document.removeEventListener("keydown", handleKey);
            overlay.remove();
            resolve(result);
        }

        function handleKey(event) {
            if (event.key === "Escape") {
                closeModal(false);
            }
        }

        overlay.querySelector(".fs-confirm-cancel")
            .addEventListener("click", function () {
                closeModal(false);
            });

        overlay.querySelector(".fs-confirm-submit")
            .addEventListener("click", function () {
                closeModal(true);
            });

        overlay.addEventListener("click", function (event) {
            if (event.target === overlay) {
                closeModal(false);
            }
        });

        document.addEventListener("keydown", handleKey);

        overlay.querySelector(".fs-confirm-cancel").focus();
    });
}
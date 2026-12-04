document.querySelectorAll("[data-dialog]").forEach((tile) => {
  const dialog = document.getElementById(tile.dataset.dialog);

  tile.addEventListener("click", () => dialog.showModal());
  dialog.addEventListener("close", () => tile.focus());
});

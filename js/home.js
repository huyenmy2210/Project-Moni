// Mở popup theo data-open-popup
document.querySelectorAll("[data-open-popup]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const popupId = btn.dataset.openPopup;
    const dialog = document.getElementById(popupId);
    if (dialog) dialog.showModal();
  });
});

// Đóng popup bằng nút có data-close-popup
document.querySelectorAll("[data-close-popup]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const dialog = btn.closest("dialog");
    if (dialog) dialog.close();
  });
});

// Đóng popup khi bấm ra ngoài backdrop
document.querySelectorAll("dialog.moni-popup").forEach((dialog) => {
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
});

// Popup 1: Chọn kỳ báo cáo
document.querySelectorAll(".period-option").forEach((option) => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".period-option").forEach((el) => {
      el.classList.remove("is-active");
    });
    option.classList.add("is-active");
  });
});

// Popup 4: Submit Thêm ví
const addWalletForm = document.getElementById("form-add-wallet");
if (addWalletForm) {
  addWalletForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dialog = addWalletForm.closest("dialog");
    if (dialog) dialog.close();
  });
}

// Popup 5: Đánh dấu tất cả đã đọc
const markReadBtn = document.getElementById("btn-mark-all-read");
if (markReadBtn) {
  markReadBtn.addEventListener("click", () => {
    document.querySelectorAll(".notif-item.is-unread").forEach((item) => {
      item.classList.remove("is-unread");
    });
  });
}
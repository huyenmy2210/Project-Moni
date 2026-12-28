document.addEventListener("DOMContentLoaded", () => {
  // Mở popup theo data-open-popup
  document.querySelectorAll("[data-open-popup]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute("data-open-popup");
      const dialog = document.getElementById(targetId);
      if (dialog && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    });
  });

  // Đóng popup theo nút data-close-popup
  document.querySelectorAll("[data-close-popup]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = btn.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  // Đóng khi bấm ra vùng nền (backdrop)
  document.querySelectorAll("dialog.moni-popup").forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  });

  // Chọn bộ lọc Ví / Danh mục
  const walletLabel = document.getElementById("selected-wallet-label");
  const categoryLabel = document.getElementById("selected-category-label");

  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const groupName = group.getAttribute("data-filter-group");
    group.querySelectorAll(".filter-option").forEach((option) => {
      option.addEventListener("click", () => {
        group.querySelectorAll(".filter-option").forEach((o) => o.classList.remove("is-active"));
        option.classList.add("is-active");

        const val = option.getAttribute("data-value");
        if (groupName === "wallet" && walletLabel) walletLabel.textContent = val;
        if (groupName === "category" && categoryLabel) categoryLabel.textContent = val;

        const dialog = option.closest("dialog");
        if (dialog) dialog.close();
      });
    });
  });

  // Nút Đặt lại cả hai bộ lọc
  document.querySelectorAll("[data-reset-filters]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (walletLabel) walletLabel.textContent = "Tất cả ví";
      if (categoryLabel) categoryLabel.textContent = "Tất cả danh mục";

      document.querySelectorAll("[data-filter-group]").forEach((group) => {
        const options = group.querySelectorAll(".filter-option");
        options.forEach((o, idx) => o.classList.toggle("is-active", idx === 0));
      });

      const dialog = btn.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  // Chọn Kỳ báo cáo
  const periodLabel = document.getElementById("selected-period-label");
  document.querySelectorAll(".period-option").forEach((option) => {
    option.addEventListener("click", () => {
      document.querySelectorAll(".period-option").forEach((o) => o.classList.remove("is-active"));
      option.classList.add("is-active");
      if (periodLabel) {
        periodLabel.textContent = option.getAttribute("data-period");
      }
      const dialog = option.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  // Bấm vào từng dòng giao dịch để mở popup Chi tiết giao dịch (dùng chung 1 dialog, tự điền dữ liệu)
  const txDetailDialog = document.getElementById("popup-tx-detail");
  const detailTitle = document.getElementById("tx-detail-title");
  const detailAmount = document.getElementById("tx-detail-amount");
  const detailCategory = document.getElementById("tx-detail-category");
  const detailWallet = document.getElementById("tx-detail-wallet");
  const detailDate = document.getElementById("tx-detail-date");

  document.querySelectorAll("[data-tx-detail]").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (e.target.closest(".row-action")) return; // Không mở nếu bấm nút sửa/xóa
      if (!txDetailDialog) return;

      detailTitle.textContent = row.dataset.title || "";
      detailAmount.textContent = row.dataset.amount || "";
      detailCategory.textContent = row.dataset.category || "";
      detailWallet.textContent = row.dataset.wallet || "";
      detailDate.textContent = row.dataset.date || "";

      txDetailDialog.showModal();
    });
  });

  // Đánh dấu tất cả thông báo đã đọc
  const markReadBtn = document.getElementById("btn-mark-all-read");
  if (markReadBtn) {
    markReadBtn.addEventListener("click", () => {
      document.querySelectorAll(".notif-item.is-unread").forEach((item) => {
        item.classList.remove("is-unread");
      });
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  function isValidEmail(email) {
    return /^[^\s@]+@gmail\.com$/i.test(email);
  }

  function setFieldError(input, errorId, message) {
    const wrap = input?.closest(".auth-input-wrap");
    const errorEl = document.getElementById(errorId);
    if (message) {
      wrap?.classList.add("is-error");
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
      return false;
    }
    wrap?.classList.remove("is-error");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
    return true;
  }

  // ==================== HIỆN / ẨN MẬT KHẨU ====================
  document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.togglePassword;
      const input = document.getElementById(targetId);
      if (!input) return;
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      btn.setAttribute("aria-label", isHidden ? "Ẩn mật khẩu" : "Hiện mật khẩu");
      btn.setAttribute("aria-pressed", String(isHidden));
    });
  });

  // ==================== XỬ LÝ FORM ĐĂNG NHẬP ====================
  const loginForm = document.getElementById("form-login");
  if (loginForm) {
    const emailInput = document.getElementById("login-email");
    const passwordInput = document.getElementById("login-password");
    const errorEl = document.getElementById("error-login");

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = (emailInput?.value || "").trim();
      const password = passwordInput?.value || "";

      const okEmail = setFieldError(
        emailInput,
        "error-login-email",
        isValidEmail(email) ? "" : "Kiểm tra lại địa chỉ email."
      );

      if (!okEmail) {
        if (errorEl) errorEl.hidden = true;
        return;
      }

      if (password.length < 6) {
        if (errorEl) {
          errorEl.textContent = "Email hoặc mật khẩu chưa đúng. Vui lòng thử lại.";
          errorEl.hidden = false;
        }
        return;
      }

      if (errorEl) {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }

      try {
        localStorage.setItem("moni_user_email", email);
      } catch (_) {
        // Bỏ qua nếu trình duyệt chặn localStorage
      }

      window.location.href = "../index.html";
    });
  }

  // ==================== XỬ LÝ FORM TẠO TÀI KHOẢN ====================
  const registerForm = document.getElementById("form-register");
  if (registerForm) {
    const nameInput = document.getElementById("register-name");
    const emailInput = document.getElementById("register-email");
    const passwordInput = document.getElementById("register-password");
    const confirmInput = document.getElementById("register-confirm");

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (nameInput?.value || "").trim();
      const email = (emailInput?.value || "").trim();
      const password = passwordInput?.value || "";
      const confirm = confirmInput?.value || "";

      const okName = setFieldError(
        nameInput,
        "error-register-name",
        name ? "" : "Vui lòng nhập họ và tên."
      );
      const okEmail = setFieldError(
        emailInput,
        "error-register-email",
        isValidEmail(email) ? "" : "Kiểm tra lại địa chỉ email."
      );
      const okPass = setFieldError(
        passwordInput,
        "error-register-password",
        password.length >= 6 ? "" : "Mật khẩu tối thiểu 6 ký tự."
      );
      const okConfirm = setFieldError(
        confirmInput,
        "error-register-confirm",
        confirm && confirm === password ? "" : "Mật khẩu chưa khớp."
      );

      if (okName && okEmail && okPass && okConfirm) {
        try {
          localStorage.setItem("moni_user_name", name);
          localStorage.setItem("moni_user_email", email);
        } catch (_) {
          // Bỏ qua nếu trình duyệt chặn localStorage
        }
        window.location.href = "verify.html#wallet";
      }
    });
  }

  // ==================== CÁC BƯỚC TRONG VERIFY.HTML ====================
  const verifySteps = document.querySelectorAll("[data-verify-step]");
  if (verifySteps.length) {
    const validSteps = ["wallet", "forgot", "code", "reset", "done"];

    function showVerifyStep(stepName, updateHash = true) {
      const target = validSteps.includes(stepName) ? stepName : "wallet";
      verifySteps.forEach((section) => {
        section.hidden = section.dataset.verifyStep !== target;
      });
      if (updateHash && window.location.hash !== `#${target}`) {
        history.replaceState(null, "", `#${target}`);
      }
    }

    const initialHash = window.location.hash ? window.location.hash.slice(1) : "wallet";
    showVerifyStep(initialHash, false);

    window.addEventListener("hashchange", () => {
      const next = window.location.hash ? window.location.hash.slice(1) : "wallet";
      showVerifyStep(next, false);
    });

    // Hiển thị tên ở bước Ví tiền mặt
    const welcomeName = document.getElementById("verify-user-name");
    if (welcomeName) {
      try {
        const savedName = localStorage.getItem("moni_user_name");
        if (savedName && savedName.trim()) {
          welcomeName.textContent = savedName.trim();
        }
      } catch (_) {
        // Giữ tên mặc định
      }
    }

    document.querySelectorAll("[data-go-home]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.href = "../index.html";
      });
    });

    // Bước: Quên mật khẩu? -> Xác minh email
    const forgotForm = document.getElementById("form-forgot");
    const forgotEmailInput = document.getElementById("forgot-email");
    const verifyEmailTarget = document.getElementById("verify-email-target");

    forgotForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = (forgotEmailInput?.value || "").trim();
      const okEmail = setFieldError(
        forgotEmailInput,
        "error-forgot-email",
        isValidEmail(email) ? "" : "Kiểm tra lại địa chỉ email."
      );
      if (!okEmail) return;

      if (verifyEmailTarget) verifyEmailTarget.textContent = email;
      try {
        localStorage.setItem("moni_reset_email", email);
      } catch (_) {
        // Bỏ qua
      }
      showVerifyStep("code");
    });

    // Bước: Xác minh email -> Đặt lại mật khẩu
    const verifyCodeForm = document.getElementById("form-verify-code");
    const verifyCodeInput = document.getElementById("verify-code-input");
    const resendNote = document.getElementById("resend-code-note");

    if (verifyEmailTarget) {
      try {
        const savedResetEmail = localStorage.getItem("moni_reset_email");
        if (savedResetEmail) verifyEmailTarget.textContent = savedResetEmail;
      } catch (_) {
        // Giữ email mặc định
      }
    }

    verifyCodeForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = (verifyCodeInput?.value || "").trim();
      const okCode = setFieldError(
        verifyCodeInput,
        "error-verify-code",
        /^\d{6}$/.test(code) ? "" : "Mã chưa đúng. Kiểm tra và thử lại."
      );
      if (okCode) {
        showVerifyStep("reset");
      }
    });

    document.getElementById("btn-resend-code")?.addEventListener("click", () => {
      if (resendNote) {
        resendNote.textContent = "Đã gửi lại mã xác minh 6 chữ số.";
        resendNote.hidden = false;
      }
    });

    // Bước: Đặt lại mật khẩu -> Đã đổi mật khẩu
    const resetForm = document.getElementById("form-reset-password");
    const resetPasswordInput = document.getElementById("reset-password");
    const resetConfirmInput = document.getElementById("reset-confirm");

    resetForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const pass = resetPasswordInput?.value || "";
      const confirm = resetConfirmInput?.value || "";

      const okPass = setFieldError(
        resetPasswordInput,
        "error-reset-password",
        pass.length >= 6 ? "" : "Mật khẩu tối thiểu 6 ký tự."
      );
      const okConfirm = setFieldError(
        resetConfirmInput,
        "error-reset-confirm",
        confirm && confirm === pass ? "" : "Mật khẩu chưa khớp."
      );

      if (okPass && okConfirm) {
        showVerifyStep("done");
      }
    });
  }
});

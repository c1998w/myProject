/**
 * 山西农业大学图书馆 - 公共脚本
 * 登录/注册表单拦截与跳转、导航高亮
 */
(function () {
  "use strict";

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // 从 localStorage 读取已注册用户（{ 用户名: 密码 }）
  function getRegisteredUsers() {
    try {
      var raw = localStorage.getItem("lib_users");
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  // 保存已注册用户到 localStorage
  function saveRegisteredUser(username, password) {
    var users = getRegisteredUsers();
    users[username] = password;
    try {
      localStorage.setItem("lib_users", JSON.stringify(users));
    } catch (e) {}
  }

  // 登录表单：仅当用户名和密码与已注册用户匹配时登录成功
  var loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var username = (document.querySelector("#login-form input[name=username]") || {}).value.trim();
      var password = (document.querySelector("#login-form input[name=password]") || {}).value;
      if (!username || !password) {
        LibToast.warning("请输入用户名和密码");
        return;
      }
      var users = getRegisteredUsers();
      if (users[username] === password) {
        try {
          sessionStorage.setItem("lib_username", username);
        } catch (err) {}
        window.location.href = "index.html";
      } else {
        LibToast.error("登录失败，用户名或密码错误，请确认后重试或先注册账号。");
      }
    });
  }

  // 注册表单：校验后保存用户到 localStorage，显示成功提示再跳转登录页
  var registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var username = (document.querySelector("#register-form input[name=username]") || {}).value.trim();
      var pwd = (document.querySelector("#register-form input[name=password]") || {}).value;
      var pwd2 = (document.querySelector("#register-form input[name=password2]") || {}).value;
      if (!username || !pwd || !pwd2) {
        LibToast.warning("请填写用户名、密码和确认密码");
        return;
      }
      if (pwd !== pwd2) {
        LibToast.error("两次输入的密码不一致");
        return;
      }
      saveRegisteredUser(username, pwd);
      var successEl = document.getElementById("register-success");
      if (successEl) {
        successEl.style.display = "block";
        registerForm.style.display = "none";
      } else {
        LibToast.success("注册成功！即将跳转到登录页。");
      }
      setTimeout(function () {
        window.location.href = "login.html?registered=1";
      }, 1500);
    });
  }

  // 登录页：若从注册页跳转而来（?registered=1），显示“注册成功，请登录”提示
  (function () {
    var tip = document.getElementById("login-registered-tip");
    if (tip && window.location.search.indexOf("registered=1") !== -1) {
      tip.style.display = "block";
    }
  })();

  // 根据当前页面为导航项添加 .active（通过 pathname 或 href 判断）
  var navLinks = document.querySelectorAll(".nav a[data-page]");
  var currentPath = window.location.pathname || "";
  var currentPage = currentPath.slice(currentPath.lastIndexOf("/") + 1) || "index.html";
  if (currentPage === "") currentPage = "index.html";
  navLinks.forEach(function (a) {
    var page = a.getAttribute("data-page");
    if (page === currentPage || (currentPage === "" && page === "index.html")) {
      a.classList.add("active");
    }
  });

  // 右上角：已登录显示用户名 + 退出登录，未登录显示登录/注册
  (function () {
    var authEl = document.getElementById("auth-links");
    if (!authEl) return;
    var username = "";
    try {
      username = sessionStorage.getItem("lib_username") || "";
    } catch (e) {}
    if (username) {
      authEl.innerHTML =
        '<div class="user-menu">' +
        '<button type="button" class="user-menu-btn" id="user-menu-btn" aria-expanded="false" aria-haspopup="true">' +
        '<span class="user-menu-name">' + escapeHtml(username) + '</span>' +
        '<span class="user-menu-arrow" aria-hidden="true">▼</span>' +
        "</button>" +
        '<div class="user-menu-dropdown" id="user-menu-dropdown" role="menu" hidden>' +
        '<a href="#" class="user-menu-item" id="user-menu-logout" role="menuitem">退出登录</a>' +
        "</div>" +
        "</div>";
      var btn = document.getElementById("user-menu-btn");
      var dropdown = document.getElementById("user-menu-dropdown");
      var logoutLink = document.getElementById("user-menu-logout");
      function closeDropdown() {
        dropdown.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      }
      function openDropdown() {
        dropdown.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
      }
      function toggleDropdown() {
        if (dropdown.hasAttribute("hidden")) openDropdown();
        else closeDropdown();
      }
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleDropdown();
      });
      logoutLink.addEventListener("click", function (e) {
        e.preventDefault();
        try {
          sessionStorage.removeItem("lib_username");
        } catch (err) {}
        closeDropdown();
        window.location.href = "index.html";
      });
      document.addEventListener("click", function () {
        closeDropdown();
      });
      dropdown.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    } else {
      authEl.innerHTML =
        '<a href="login.html" class="btn">登录</a>' +
        '<a href="register.html" class="btn btn-primary">注册</a>';
    }
  })();
})();

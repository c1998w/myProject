/**
 * 山西农业大学图书馆 - Toast 消息提示组件
 * 参考 Ant Design Message 组件效果：顶部居中、自动消失、类型图标
 * @author jiajing(jiajing@163.com)
 * @version v1
 */
(function () {
  "use strict";

  var DURATION = 3000;
  var CONTAINER_ID = "lib-toast-container";

  function getContainer() {
    var el = document.getElementById(CONTAINER_ID);
    if (!el) {
      el = document.createElement("div");
      el.id = CONTAINER_ID;
      el.className = "lib-toast-container";
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    return el;
  }

  function createToast(type, message) {
    var icons = {
      success: "\u2713",
      error: "\u00D7",
      warning: "\u26A0",
      info: "\u2139",
    };
    var icon = icons[type] || icons.info;
    var item = document.createElement("div");
    item.className = "lib-toast lib-toast--" + type;
    item.setAttribute("role", "alert");
    item.innerHTML =
      '<span class="lib-toast-icon" aria-hidden="true">' +
      icon +
      "</span>" +
      '<span class="lib-toast-text">' +
      escapeHtml(String(message)) +
      "</span>";
    return item;
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function show(type, message) {
    var container = getContainer();
    var item = createToast(type, message);
    container.appendChild(item);
    requestAnimationFrame(function () {
      item.classList.add("lib-toast--visible");
    });
    setTimeout(function () {
      item.classList.remove("lib-toast--visible");
      setTimeout(function () {
        if (item.parentNode) {
          item.parentNode.removeChild(item);
        }
      }, 300);
    }, DURATION);
  }

  window.LibToast = {
    success: function (msg) {
      show("success", msg);
    },
    error: function (msg) {
      show("error", msg);
    },
    warning: function (msg) {
      show("warning", msg);
    },
    info: function (msg) {
      show("info", msg);
    },
  };
})();

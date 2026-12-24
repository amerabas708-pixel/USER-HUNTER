
"use strict";

const API_URL = "https://user-hunter-api.amerabas560.workers.dev";

/*
 USER HUNTER
 Developer: Ameer Abbas Al-Dawoodi
 Version: 2.1
*/

const settings = {
  count: 10,
  length: 6
};

// التنقل بين الأقسام
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const page = document.getElementById(pageId);

  if (page) {
    page.classList.add("active");
  }
}

// حفظ الإعدادات
function saveSettings() {
  const count = Number(document.getElementById("count").value);
  const length = Number(document.getElementById("length").value);

  if (
    !Number.isInteger(count) ||
    !Number.isInteger(length) ||
    count < 1 ||
    count > 100 ||
    length < 3 ||
    length > 20
  ) {
    alert("يرجى إدخال أرقام صحيحة");
    return;
  }

  settings.count = count;
  settings.length = length;

  localStorage.setItem(
    "userHunterSettings",
    JSON.stringify(settings)
  );

  document.getElementById("settingsMessage").textContent =
    "تم حفظ الإعدادات بنجاح";
}

// استعادة الإعدادات
function loadSettings() {
  const saved = localStorage.getItem("userHunterSettings");

  if (saved) {
    try {
      const data = JSON.parse(saved);

      if (
        Number.isInteger(data.count) &&
        data.count >= 1 &&
        data.count <= 100 &&
        Number.isInteger(data.length) &&
        data.length >= 3 &&
        data.length <= 20
      ) {
        settings.count = data.count;
        settings.length = data.length;
      }
    } catch {
      localStorage.removeItem("userHunterSettings");
    }
  }

  const countInput = document.getElementById("count");
  const lengthInput = document.getElementById("length");

  if (countInput) countInput.value = settings.count;
  if (lengthInput) lengthInput.value = settings.length;
}

// فحص الحساب
async function checkPlatform(platform) {
  const allowed = ["instagram", "tiktok"];

  if (!allowed.includes(platform)) return;

  const container = document.getElementById(
    platform + "Results"
  );

  if (!container) return;

  const username = prompt("أدخل اسم المستخدم المراد فحصه:");

  if (!username || !username.trim()) return;

  const cleanUsername = username.trim().replace(/^@/, "");

  container.textContent = "جاري فحص الحساب...";

  try {
    const params = new URLSearchParams({
      platform,
      username: cleanUsername
    });

    const response = await fetch(
      API_URL + "/check?" + params.toString()
    );

    const data = await response.json();

    if (!response.ok) {
      container.textContent =
        data.error || "تعذّر تنفيذ الفحص.";
      return;
    }

    const messages = {
      found: "الحساب موجود.",
      not_found: "لم يتم العثور على الحساب، لكن التوفر غير مؤكد.",
      unknown: "تعذّر التأكد من حالة الحساب."
    };

    container.textContent =
      "@" + cleanUsername + " - " +
      (messages[data.status] || "نتيجة غير معروفة.");

  } catch (error) {
    container.textContent =
      "تعذّر الاتصال بالسيرفر.";
  }
}

// إدارة جهات الاتصال
function addContact() {
  const nameInput = document.getElementById("contactName");
  const numberInput = document.getElementById("contactNumber");

  const name = nameInput.value.trim();
  const number = numberInput.value.trim();

  if (!name || !/^\+?[0-9]{7,15}$/.test(number)) {
    alert("يرجى إدخال اسم ورقم هاتف صحيح");
    return;
  }

  const container = document.getElementById("whatsappResults");

  if (!container) return;

  const item = document.createElement("div");
  item.className = "result-item";

  const details = document.createElement("span");
  details.textContent = name + " : " + number;

  const removeButton = document.createElement("button");
  removeButton.textContent = "حذف";
  removeButton.onclick = () => item.remove();

  item.append(details, removeButton);
  container.appendChild(item);

  nameInput.value = "";
  numberInput.value = "";
}

// تشغيل التطبيق
document.addEventListener("DOMContentLoaded", () => {
  loadSettings();
  showPage("home");
});

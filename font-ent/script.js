// ==========================
// 🔗 API endpoints
// ==========================
const API_URL_CHAT = "http://localhost:8000/chat";
const API_URL_POTENTIAL = "http://localhost:8000/potential_customer";
// const API_URL_ORDER = "http://localhost:8000/order";
const API_URL_CONSULT = "http://localhost:8000/consultations";

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");
const themeText = themeToggle.querySelector("span");

// ==========================
// 🌗 Theme toggle
// ==========================
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeIcon.setAttribute("data-lucide", "sun");
  themeText.textContent = "Light";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  themeIcon.setAttribute("data-lucide", isLight ? "sun" : "moon");
  themeText.textContent = isLight ? "Light" : "Dark";
  lucide.createIcons();
});

// ==========================
// 🧠 Session & Startup
// ==========================
window.addEventListener("beforeunload", () => sessionStorage.removeItem("customer_info"));
window.addEventListener("load", () => {
  const customer = JSON.parse(sessionStorage.getItem("customer_info") || "null");
  if (!customer) openCustomerModal();
});

// ==========================
// 🧩 Icon Init
// ==========================
function iconify() {
  try { lucide.createIcons(); } catch (_) {}
}
iconify();

// ==========================
// 💬 Chat Message Rendering (Fixed formatting bug)
// ==========================
function appendMessage(role, text) {
  const chat = document.getElementById("chatBody");
  const wrapper = document.createElement("div");
  wrapper.className = `flex gap-3 mb-4 ${role === "bot" ? "items-start" : "items-end justify-end"}`;

  // Avatar
  if (role === "bot") {
    const avatar = document.createElement("div");
    avatar.className = "w-8 h-8 rounded-full bg-indigo-500/30 border border-indigo-300/30 flex items-center justify-center shrink-0";
    avatar.innerHTML = `<i data-lucide="bot" class="w-4 h-4 text-indigo-300"></i>`;
    wrapper.appendChild(avatar);
  }

  // Nội dung chat
  const bubble = document.createElement("div");
  bubble.className = `max-w-[75%] md:max-w-[70%] px-4 py-3 rounded-2xl leading-relaxed whitespace-pre-line shadow-[0_0_8px_rgba(99,102,241,0.2)] ${
    role === "bot" ? "bg-indigo-950/40 text-slate-100 border border-indigo-500/10" : "bg-indigo-500 text-white"
  }`;

  // ✅ FIX: Xử lý Markdown và xuống dòng đúng
  let formatted = text || "";
  formatted = formatted.replace(/\n{2,}/g, "<br><br>");
  formatted = formatted.replace(/\n/g, "<br>");
  formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");
  formatted = formatted.replace(/\*(.*?)\*/g, "<i>$1</i>");
  formatted = formatted.replace(/^- (.*?)(<br>|$)/gm, "• $1<br>");

  bubble.innerHTML = formatted.trim();
  wrapper.appendChild(bubble);
  chat.appendChild(wrapper);

  chat.scrollTop = chat.scrollHeight;
  iconify();
}

// ==========================
// ✨ Typing Indicator (AI đang phản hồi)
// ==========================
function showTyping() {
  const chat = document.getElementById("chatBody");
  const wrap = document.createElement("div");
  wrap.className = "flex gap-3 mb-4 items-start";
  wrap.id = "typingRow";
  wrap.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-indigo-500/30 border border-indigo-300/30 flex items-center justify-center shrink-0">
      <i data-lucide="bot" class="w-4 h-4 text-indigo-300"></i>
    </div>
    <div class="bubble bot rounded-2xl px-4 py-3 bg-indigo-950/30 text-slate-300 border border-indigo-500/10">
      <div class="typing flex gap-1"><span></span><span></span><span></span></div>
    </div>`;
  chat.appendChild(wrap);
  chat.scrollTop = chat.scrollHeight;
  return wrap;
}

// ==========================
// 🧾 Customer Modal
// ==========================
function openCustomerModal() {
  const modal = document.getElementById("customerModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}
function closeCustomerModal() {
  const modal = document.getElementById("customerModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// ==========================
// 💾 Save Customer Info
// ==========================
async function submitCustomerForm() {
  const name = document.getElementById("cus_name").value.trim();
  const phone = document.getElementById("cus_phone").value.trim();
  const email = document.getElementById("cus_email").value.trim();
  const address = document.getElementById("cus_address").value.trim();
  const phonePattern = /^0\d{9,10}$/;

  if (!name || !phone || !address) return toast("⚠️ Vui lòng nhập đầy đủ Họ tên, SĐT và Địa chỉ!");
  if (!phonePattern.test(phone)) return toast("⚠️ Số điện thoại không hợp lệ (10-11 số, bắt đầu bằng 0)!");

  const payload = { name, phone, email, address };
  try {
    const res = await fetch(API_URL_POTENTIAL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) {
      sessionStorage.setItem("customer_info", JSON.stringify(payload));
      closeCustomerModal();
      appendMessage("bot", "✅ Thông tin khách hàng đã được lưu. Bạn có thể bắt đầu trò chuyện hoặc đặt lịch tư vấn!");
    } else toast("⚠️ Không thể lưu thông tin khách hàng!");
  } catch (err) {
    toast("❌ Lỗi kết nối server");
  }
}

// ==========================
// 🤖 Chat Function
// ==========================
async function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();
  if (!message) return;

  appendMessage("user", message);
  input.value = "";
  const typing = showTyping();

  try {
    const res = await fetch(API_URL_CHAT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: message })
    });
    const data = await res.json();
    typing.remove();
    appendMessage("bot", data.responses ? data.responses[0] : (data.response || "🤖 Xin lỗi, tôi chưa rõ ý bạn."));
  } catch (err) {
    typing.remove();
    appendMessage("bot", "⚠️ Lỗi kết nối: không gửi được yêu cầu.");
  }
}

// ==========================
// 🔔 Toast Notification
// ==========================
function toast(text) {
  const t = document.createElement("div");
  t.className = "fixed left-1/2 -translate-x-1/2 bottom-6 z-[100] px-4 py-2 rounded-xl glass shadow-[var(--glow)] text-sm";
  t.textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

// ==========================
// 📅 MODAL TƯ VẤN
// ==========================
function openConsultForm() {
  const modal = document.getElementById("consultModal");
  const saved = JSON.parse(sessionStorage.getItem("customer_info") || "{}");
  document.getElementById("cs_name").value = saved.name || "";
  document.getElementById("cs_phone").value = saved.phone || "";
  document.getElementById("cs_email").value = saved.email || "";
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeConsultForm() {
  const modal = document.getElementById("consultModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// ==========================
// 📩 GỬI LỊCH TƯ VẤN
// ==========================
async function submitConsultForm() {
  const name = document.getElementById("cs_name").value.trim();
  const phone = document.getElementById("cs_phone").value.trim();
  const email = document.getElementById("cs_email").value.trim();
  const time = document.getElementById("cs_time").value.trim();
  const note = document.getElementById("cs_note").value.trim();

  if (!name || !phone || !time) return toast("⚠️ Vui lòng nhập Họ tên, Số điện thoại và Thời gian!");

  const payload = { name, phone, email, consultation_time: time, note };

  try {
    const res = await fetch(API_URL_CONSULT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (data.success) {
      toast("✅ Lịch tư vấn đã được lưu!");
      closeConsultForm();
      appendMessage("bot", `📅 Cảm ơn ${name}! Lịch tư vấn của bạn đã được ghi nhận vào lúc **${time}**.`);
    } else toast("⚠️ Không thể lưu lịch tư vấn!");
  } catch (err) {
    toast("❌ Lỗi kết nối server!");
  }
}

// ==========================
// 🎛️ Event Listeners
// ==========================
document.getElementById("btnSend").addEventListener("click", sendMessage);
document.getElementById("btnConsult")?.addEventListener("click", openConsultForm);
document.getElementById("userInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

document.getElementById("btnCustomer")?.addEventListener("click", openCustomerModal);
document.getElementById("btnUpdateInfo")?.addEventListener("click", openCustomerModal);
document.getElementById("btnClear")?.addEventListener("click", () => {
  document.getElementById("chatBody").innerHTML = "";
  appendMessage("bot", "🧹 Đã xóa cuộc trò chuyện. Bạn có thể bắt đầu lại!");
});

// // 🟣 Category chips → quick chat
// document.querySelectorAll("nav [data-action]").forEach((btn) => {
//   btn.addEventListener("click", () => sendMessageFrom(btn.getAttribute("data-action")));
// });

function sendMessageFrom(text) {
  document.getElementById("userInput").value = text;
  sendMessage();
}

// ==========================
// 🔐 ADMIN SHORTCUT
// ==========================
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
    const code = prompt("🔐 Nhập mã truy cập quản trị:");
    if (code === "an21052004") {
      alert("✅ Xác thực thành công! Đang chuyển đến trang quản trị...");
      window.location.href = "admin.html";
    } else if (code !== null) {
      alert("❌ Mã truy cập sai hoặc không hợp lệ!");
    }
  }
});

// ==========================
// 🟣 Category mapping → AI keyword
// ==========================
const CATEGORY_MAP = {
  "💻 Laptop & PC": "laptop",
  "📱 Smartphone": "smartphone",
  "🎧 Tai nghe & Phụ kiện": "accessory",
  "⌚ Đồng hồ thông minh": "smartwatch",
  "🏠 Thiết bị nhà thông minh": "smarthome",
  "🎮 Máy chơi game": "console",
  "🖥️ Màn hình - Văn phòng": "office",
  "🔥 Sản phẩm hot": "hot",
};

// ✅ FIX: đợi DOM load xong mới gắn sự kiện
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("nav [data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-action");
      const mapped = CATEGORY_MAP[action] || action;
      sendMessageFrom(mapped);
    });
  });
});

// ==========================
// 🌐 API endpoints
// ==========================
const API_URL_POTENTIAL = "http://localhost:8000/potential_customer";
const API_URL_CONSULT = "http://localhost:8000/consultations";
// const API_URL_ORDERS = "http://localhost:8000/orders";


// ==========================
// 🧠 Khởi tạo
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  loadCustomers();
  // loadOrders();       // ✅ thay vì loadProducts()
  loadConsultations();

  document.getElementById("btnRefresh").addEventListener("click", () => {
    loadCustomers();
    // loadOrders();
    loadConsultations();
  });
});


// ==========================
// 👥 Quản lý khách hàng
// ==========================
async function loadCustomers() {
  const tbody = document.getElementById("customerList");
  tbody.innerHTML = "<tr><td colspan='4' class='p-3 text-center text-slate-400'>Đang tải...</td></tr>";

  try {
    const res = await fetch(API_URL_POTENTIAL);
    const resData = await res.json();
    const data = resData.customers || resData || [];

    console.log("📦 Dữ liệu khách hàng:", data);

    if (!Array.isArray(data)) throw new Error("Dữ liệu không hợp lệ");

    if (data.length === 0) {
      tbody.innerHTML = "<tr><td colspan='4' class='p-3 text-center text-slate-400'>Không có khách hàng nào.</td></tr>";
      return;
    }

    tbody.innerHTML = data
      .map(
        (c) => `
      <tr class="border-b border-slate-800 hover:bg-slate-800/50">
        <td class="p-2">${c.name || "—"}</td>
        <td class="p-2">${c.phone || "—"}</td>
        <td class="p-2">${c.address || "—"}</td>
        <td class="p-2 text-center">
          <button onclick="deleteCustomer('${c.id}')" class="text-red-400 hover:text-red-300">🗑</button>
        </td>
      </tr>
    `
      )
      .join("");
  } catch (err) {
    console.error("❌ Lỗi tải khách hàng:", err);
    tbody.innerHTML =
      "<tr><td colspan='4' class='p-3 text-center text-red-400'>Lỗi tải dữ liệu!</td></tr>";
  }
}

async function deleteCustomer(id) {
  if (!confirm("Bạn có chắc muốn xóa khách hàng này?")) return;
  try {
    const res = await fetch(`${API_URL_POTENTIAL}/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) {
      alert("✅ Đã xóa khách hàng!");
      loadCustomers();
    } else {
      alert("⚠️ Không thể xóa khách hàng!");
    }
  } catch (err) {
    console.error("❌ Lỗi xóa khách hàng:", err);
    alert("❌ Lỗi khi xóa khách hàng!");
  }
}

// // ==========================
// // 📦 Quản lý sản phẩm
// // ==========================
// async function loadProducts() {
//   const tbody = document.getElementById("productList");
//   tbody.innerHTML = "<tr><td colspan='3' class='p-3 text-center text-slate-400'>Đang tải...</td></tr>";

//   try {
//     const res = await fetch(API_PRODUCTS);
//     const data = await res.json();
//     console.log("📦 Dữ liệu sản phẩm:", data);

//     if (!Array.isArray(data)) throw new Error("Dữ liệu sản phẩm không hợp lệ");

//     if (data.length === 0) {
//       tbody.innerHTML =
//         "<tr><td colspan='3' class='p-3 text-center text-slate-400'>Chưa có sản phẩm nào.</td></tr>";
//       return;
//     }

//     tbody.innerHTML = data
//       .map(
//         (p) => `
//       <tr class="border-b border-slate-800 hover:bg-slate-800/50">
//         <td class="p-2">${p.name || "—"}</td>
//         <td class="p-2">${p.price ? p.price.toLocaleString() + " ₫" : "—"}</td>
//         <td class="p-2 text-center space-x-2">
//           <button onclick="editProduct('${p.id}', '${p.name}', ${p.price})" class="text-yellow-400 hover:text-yellow-300">✏️</button>
//           <button onclick="deleteProduct('${p.id}')" class="text-red-400 hover:text-red-300">🗑</button>
//         </td>
//       </tr>
//     `
//       )
//       .join("");
//   } catch (err) {
//     console.error("❌ Lỗi tải sản phẩm:", err);
//     tbody.innerHTML =
//       "<tr><td colspan='3' class='p-3 text-center text-red-400'>Lỗi tải dữ liệu sản phẩm!</td></tr>";
//   }
// }

// async function addProduct() {
//   const name = document.getElementById("newName").value.trim();
//   const price = +document.getElementById("newPrice").value;

//   if (!name || !price) return alert("⚠️ Vui lòng nhập đầy đủ tên và giá sản phẩm!");

//   try {
//     const res = await fetch(API_PRODUCTS, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, price }),
//     });
//     const data = await res.json();
//     if (data.success) {
//       alert("✅ Đã thêm sản phẩm mới!");
//       document.getElementById("newName").value = "";
//       document.getElementById("newPrice").value = "";
//       loadProducts();
//     } else {
//       alert("⚠️ Không thể thêm sản phẩm!");
//     }
//   } catch (err) {
//     console.error("❌ Lỗi thêm sản phẩm:", err);
//     alert("❌ Lỗi khi thêm sản phẩm!");
//   }
// }

// async function editProduct(id, oldName, oldPrice) {
//   const name = prompt("Nhập tên mới:", oldName);
//   const price = prompt("Nhập giá mới:", oldPrice);
//   if (!name || !price) return;

//   try {
//     const res = await fetch(`${API_PRODUCTS}/${id}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, price: +price }),
//     });
//     const data = await res.json();
//     if (data.success) {
//       alert("✅ Đã cập nhật sản phẩm!");
//       loadProducts();
//     } else {
//       alert("⚠️ Không thể cập nhật sản phẩm!");
//     }
//   } catch (err) {
//     console.error("❌ Lỗi cập nhật sản phẩm:", err);
//     alert("❌ Lỗi khi sửa sản phẩm!");
//   }
// }

// async function deleteProduct(id) {
//   if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;

//   try {
//     const res = await fetch(`${API_PRODUCTS}/${id}`, { method: "DELETE" });
//     const data = await res.json();
//     if (data.success) {
//       alert("✅ Đã xóa sản phẩm!");
//       loadProducts();
//     } else {
//       alert("⚠️ Không thể xóa sản phẩm!");
//     }
//   } catch (err) {
//     console.error("❌ Lỗi xóa sản phẩm:", err);
//     alert("❌ Lỗi khi xóa sản phẩm!");
//   }
// }
// ==========================
// 📅 Quản lý lịch tư vấn
// ==========================
async function loadConsultations() {
  const tbody = document.getElementById("consultationList");
  tbody.innerHTML = "<tr><td colspan='5' class='p-3 text-center text-slate-400'>Đang tải...</td></tr>";

  try {
    const res = await fetch(API_URL_CONSULT);
    const resData = await res.json();
    const data = resData.consultations || resData || [];

    if (!Array.isArray(data)) throw new Error("Dữ liệu lịch tư vấn không hợp lệ");

    if (data.length === 0) {
      tbody.innerHTML = "<tr><td colspan='5' class='p-3 text-center text-slate-400'>Không có lịch tư vấn nào.</td></tr>";
      return;
    }

    tbody.innerHTML = data.map(c => `
      <tr class="border-b border-slate-800 hover:bg-slate-800/50">
        <td class="p-2">${c.name || "—"}</td>
        <td class="p-2">${c.phone || "—"}</td>
        <td class="p-2">${c.email || "—"}</td>
        <td class="p-2">${c.consultation_time || "—"}</td>
        <td class="p-2 text-center">
          <button onclick="deleteConsultation('${c.id}')" class="text-red-400 hover:text-red-300">🗑</button>
        </td>
      </tr>
    `).join("");
  } catch (err) {
    console.error("❌ Lỗi tải lịch tư vấn:", err);
    tbody.innerHTML = "<tr><td colspan='5' class='p-3 text-center text-red-400'>Lỗi tải dữ liệu!</td></tr>";
  }
}

async function deleteConsultation(id) {
  if (!confirm("Xóa lịch tư vấn này?")) return;
  await fetch(`${API_URL_CONSULT}/${id}`, { method: "DELETE" });
  loadConsultations();
}




// ==========================
// 📦 Quản lý đơn hàng khách
// ==========================
// async function loadOrders() {
//   const tbody = document.getElementById("productList");
//   tbody.innerHTML = "<tr><td colspan='5' class='p-3 text-center text-slate-400'>Đang tải...</td></tr>";

//   try {
//     const res = await fetch(API_URL_ORDERS);
//     const data = await res.json();

//     if (!data.orders || data.orders.length === 0) {
//       tbody.innerHTML = "<tr><td colspan='5' class='p-3 text-center text-slate-400'>Chưa có đơn hàng nào.</td></tr>";
//       return;
//     }

//     tbody.innerHTML = data.orders.map(o => `
//       <tr class="border-b border-slate-800 hover:bg-slate-800/50">
//         <td class="p-2">${o.product}</td>
//         <td class="p-2">${o.quantity}</td>
//         <td class="p-2">${o.customer_name}</td>
//         <td class="p-2">${o.phone}</td>
//         <td class="p-2 text-center">
//           <button onclick="deleteOrder(${o.id})" class="text-red-400 hover:text-red-300">🗑</button>
//         </td>
//       </tr>
//     `).join("");
//   } catch (err) {
//     console.error("Lỗi tải đơn hàng:", err);
//     tbody.innerHTML = "<tr><td colspan='5' class='p-3 text-center text-red-400'>Lỗi tải dữ liệu!</td></tr>";
//   }
// }

// async function deleteOrder(id) {
//   if (!confirm("Xóa đơn hàng này?")) return;
//   await fetch(`${API_URL_ORDERS}/${id}`, { method: "DELETE" });
//   loadOrders();
// }


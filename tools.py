# ==========================
# tools.py — AT Shop Vietnam
# ==========================
from langchain.tools import tool
from typing import Literal
import logging
from db import (
    add_potential_customer,
    save_consultation_to_db,
    get_connection
)

# ==========================
# 🧠 SESSION CACHE
# ==========================
session_cache = {}  # {phone: {name, address, email}}

# ==========================
# 🏢 TOOL: Thông tin công ty & danh mục sản phẩm
# ==========================
@tool("get_company_info", description="Cung cấp thông tin về công ty, danh mục sản phẩm, dịch vụ, hoặc chương trình khuyến mãi.")
def get_company_info(info_type: Literal[
    "company", "products", "services",
    "laptop", "smartphone", "accessory",
    "smartwatch", "smarthome", "console",
    "office", "hot"
]) -> str:
    """Trả về thông tin công ty, dịch vụ hoặc mô tả chi tiết từng danh mục sản phẩm của AT Shop Vietnam."""

    company_intro = (
        "🏢 **AT Shop Vietnam Co., Ltd.** 🇻🇳\n"
        "📍 **Số 20, ngõ 5, Bala, tổ 1, Phú Lương, Hà Đông, Hà Nội**\n"
        "☎️ **0373 450 940** | 🌐 **https://atshop.vn** | ✉️ **antruongg004@gmail.com**\n\n"
        "💡 Chuyên cung cấp thiết bị công nghệ, điện tử, phụ kiện chính hãng với giá tốt nhất.\n"
        "🎯 Cam kết: Giao nhanh – Bảo hành tận tâm – Uy tín hàng đầu Việt Nam."
    )

    services = (
        "🔧 **Dịch vụ AT Shop:**\n"
        "- Giao hàng toàn quốc (2h nội thành / 24h liên tỉnh)\n"
        "- Đổi trả trong 7 ngày nếu lỗi kỹ thuật\n"
        "- Thanh toán linh hoạt: COD, chuyển khoản, ví điện tử\n"
        "- Bảo hành chính hãng 12–24 tháng\n"
        "- Tổng đài hỗ trợ: 0373 450 940"
    )

    laptops = (
        "💻 **Laptop & PC**\n"
        "- Dell, HP, Asus, Lenovo, MSI, Acer\n"
        "- Laptop gaming, đồ họa, văn phòng\n"
        "- Ưu đãi học sinh - sinh viên đến 15%"
    )

    phones = (
        "📱 **Smartphone**\n"
        "- iPhone, Samsung, Xiaomi, OPPO, Vivo\n"
        "- Trả góp 0%, đổi cũ lấy mới\n"
        "- Tặng kèm ốp, sạc nhanh, bảo hành 1 đổi 1"
    )

    accessories = (
        "🎧 **Phụ kiện công nghệ**\n"
        "- Tai nghe, sạc, dây cáp, chuột, bàn phím\n"
        "- Hãng: Baseus, Anker, Ugreen, Apple\n"
        "- Giảm 10% khi mua kèm thiết bị chính"
    )

    smartwatches = (
        "⌚ **Đồng hồ thông minh**\n"
        "- Apple Watch, Samsung Watch, Amazfit\n"
        "- Đo nhịp tim, giấc ngủ, SpO₂\n"
        "- Giảm giá 20% combo đồng hồ + tai nghe"
    )

    smarthome = (
        "🏠 **Nhà thông minh**\n"
        "- Camera an ninh, cảm biến, đèn thông minh\n"
        "- Hỗ trợ Google Home, Alexa\n"
        "- Lắp đặt tận nơi HN & HCM"
    )

    hot = (
        "🔥 **Khuyến mãi nổi bật**\n"
        "- iPhone 16 Pro Max giảm ngay 3 triệu\n"
        "- Laptop MSI Gaming tặng balo + chuột\n"
        "- AirPods 3 mua 1 tặng 1 khi mua cùng iPad\n"
        "- Ưu đãi đến **31/10/2025** ⏰"
    )

    mapping = {
        "company": company_intro,
        "products": f"{laptops}\n\n{phones}\n\n{accessories}\n\n{smartwatches}\n\n{smarthome}\n\n{hot}",
        "services": services,
        "laptop": laptops,
        "smartphone": phones,
        "accessory": accessories,
        "smartwatch": smartwatches,
        "smarthome": smarthome,
        "console": "🎮 Tạm thời chưa có thông tin máy chơi game, bạn có thể xem danh mục khác nhé!",
        "office": "🖥️ Màn hình, máy in, thiết bị văn phòng hiện đang cập nhật.",
        "hot": hot,
    }

    return mapping.get(info_type, "❌ Không nhận diện được danh mục yêu cầu.")


# ==========================
# 🧩 TOOL: Phân loại khách hàng
# ==========================
@tool("classify_customer", description="Phân loại khách hàng dựa trên nội dung tin nhắn (Tiềm năng, Quan tâm, hoặc Không tiềm năng).")
def classify_customer(message: str) -> str:
    msg = message.lower()
    if any(k in msg for k in ["mua", "đặt hàng", "giá", "bao nhiêu", "ship", "khuyến mãi", "liên hệ", "tư vấn", "gọi lại"]):
        return "Tiềm năng"
    elif any(k in msg for k in ["không mua", "test bot", "để sau", "xem thử"]):
        return "Không tiềm năng"
    return "Quan tâm"


# ==========================
# 💾 TOOL: Lưu khách hàng tiềm năng
# ==========================
@tool("save_potential_customer", description="Lưu thông tin khách hàng tiềm năng vào database.")
def save_potential_customer_tool(name: str, phone: str, address: str = "", email: str = "") -> str:
    success = add_potential_customer(name, phone, email, address)
    if success:
        session_cache[phone] = {"name": name, "phone": phone, "address": address, "email": email}
        logging.info(f"✅ Đã lưu khách hàng tiềm năng: {name} ({phone})")
        return f"✅ Đã lưu khách hàng tiềm năng: {name} ({phone})"
    return "❌ Không thể lưu khách hàng vào database."


# ==========================
# 📅 TOOL: Lưu lịch tư vấn (tự cập nhật trạng thái khách hàng tiềm năng)
# ==========================
@tool("save_consultation_schedule_tool", description="Lưu lịch tư vấn gồm tên, SĐT, email, địa chỉ, thời gian. Nếu khách chưa có, tự động thêm vào khách hàng tiềm năng.")
def save_consultation_schedule_tool(name: str, phone: str, email: str = "", consultation_time: str = "", address: str = ""):
    conn = get_connection()
    cursor = conn.cursor()

    # ✅ Kiểm tra khách đã tồn tại chưa
    cursor.execute("SELECT id FROM potential_customers WHERE phone=%s", (phone,))
    existing = cursor.fetchone()

    if not existing:
        # ✅ Nếu chưa có → thêm khách hàng tiềm năng (có address)
        cursor.execute("""
            INSERT INTO potential_customers (name, phone, email, address, note, created_at)
            VALUES (%s, %s, %s, %s, 'Tạo tự động khi đặt lịch tư vấn', NOW())
        """, (name, phone, email, address))
        conn.commit()
    else:
        # ✅ Nếu có rồi thì cập nhật lại nếu còn trống
        cursor.execute("""
            UPDATE potential_customers
            SET 
                name = COALESCE(NULLIF(%s, ''), name),
                email = COALESCE(NULLIF(%s, ''), email),
                address = COALESCE(NULLIF(%s, ''), address)
            WHERE phone = %s
        """, (name, email, address, phone))
        conn.commit()

    # ✅ Lưu lịch tư vấn
    cursor.execute("""
        INSERT INTO consultations (name, phone, email, consultation_time, created_at)
        VALUES (%s, %s, %s, %s, NOW())
    """, (name, phone, email, consultation_time))
    conn.commit()
    conn.close()

    return f"📅 Đã lưu lịch tư vấn cho {name} vào {consultation_time}."


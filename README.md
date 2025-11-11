<div align="center">

# AT Shop Vietnam — AI Sales Assistant  

Nền Tảng AI Tư Vấn & Đặt Hàng Tự Động Cho Thương Mại Điện Tử  

![AT Shop Logo](https://cdn-icons-png.flaticon.com/512/2331/2331970.png)

Sử dụng AI để tư vấn sản phẩm, xử lý đơn hàng, phân loại khách hàng và đặt lịch tư vấn online một cách tự động.  

</div>

## 📋 Mục Lục

- [Giới Thiệu](#-giới-thiệu)
- [Tính Năng](#-tính-năng)
- [Công Nghệ](#️-công-nghệ)
- [Kiến Trúc Hệ Thống](#️-kiến-trúc-hệ-thống)
- [Cài Đặt](#-cài-đặt)
- [Sử Dụng](#-sử-dụng)
- [API Documentation](#-api-documentation)
- [Tài Liệu](#-tài-liệu)
- [Đóng Góp](#️-đóng-góp)
- [License](#-license)

---

## 🎯 Giới Thiệu
**AT Shop AI Assistant** là nền tảng chatbot thông minh được phát triển cho **AT Shop Vietnam** – hệ thống thương mại điện tử chuyên về thời trang và phụ kiện.  
Khai thác sức mạnh của **Groq LLM (Llama 3)** kết hợp **LangChain**, hệ thống giúp khách hàng:

- 🧠 **Tư vấn sản phẩm** — Gợi ý trang phục, size, màu sắc, và combo ưu đãi.  
- 🛒 **Xử lý đơn hàng** — Thêm sản phẩm vào giỏ, tính tổng và xác nhận đơn.  
- 👤 **Thu thập thông tin khách hàng** — Ghi nhận tên, số điện thoại, email, địa chỉ.  
- 🗂️ **Phân loại khách hàng** — Đánh giá tiềm năng mua hàng dựa trên hội thoại.  
- 📅 **Đặt lịch tư vấn online** — Hỗ trợ khách hàng muốn trao đổi trực tiếp với chuyên viên.  

🌟 **Điểm Đặc Biệt**

- ✅ **Hoàn toàn tự động** – AI đảm nhiệm từ tư vấn → chốt đơn → đặt lịch.  
- ✅ **Ngôn ngữ tự nhiên tiếng Việt** – Giao tiếp thân thiện, tự nhiên.  
- ✅ **Công cụ nội bộ mạnh mẽ** – `create_order`, `save_potential_customer`, `save_consultation_schedule_tool`.  
- ✅ **Kết nối MariaDB** – Lưu lịch sử chat, khách hàng, đơn hàng, và lịch tư vấn.  

---

## ✨ Tính Năng

🤖 **1. Tư Vấn Sản Phẩm Thông Minh**
- AI chào khách, hỏi nhu cầu, gợi ý sản phẩm theo danh mục (áo, quần, giày, phụ kiện).  
- Gợi ý theo tag: “New Arrival”, “Best Seller”, “Discount”.  
- Hiển thị ảnh sản phẩm, giá, mô tả (từ frontend).  

🛍️ **2. Xử Lý Đơn Hàng**
- Thêm/xóa sản phẩm vào giỏ tạm.  
- Hiển thị danh sách giỏ hàng, tổng tiền.  
- Xác nhận đơn → gọi tool `create_order`.  

📋 **3. Thu Thập Thông Tin Khách Hàng**
- Hỏi: **Họ tên**, **SĐT**, **Email**, **Địa chỉ giao hàng**.  
- Kiểm tra và xác nhận trước khi lưu DB.  

💾 **4. Lưu Dữ Liệu & Quản Lý Đơn Hàng**
- Lưu đơn hàng vào bảng `orders`.  
- Lưu khách tiềm năng vào `potential_customers`.  
- Lưu lịch tư vấn vào `consultations`.  

💡 **5. Phân Loại Khách Hàng**
- AI tự động gán loại khách:
  - 🟢 Tiềm năng (quan tâm cao)
  - 🟡 Quan tâm (chưa quyết định)
  - 🔴 Không tiềm năng (chỉ xem)  

📅 **6. Đặt Lịch Tư Vấn Online**
- AI gợi ý khung giờ, kênh tư vấn (Zalo, Zoom).  
- Lưu lịch tư vấn vào DB qua `save_consultation_schedule_tool`.  

🛡️ **7. Bảo Mật & Quản Lý Lỗi**
- Tự động xử lý lỗi API/DB.  
- CORS hỗ trợ frontend từ mọi domain.  
- Log chi tiết giúp debug hành vi AI.  

---

## 🛠️ Công Nghệ

| Công Nghệ | Phiên Bản | Mục Đích |
|-----------|-----------|----------|
| [Python](https://python.org) | 3.12+ | Ngôn ngữ chính |
| [FastAPI](https://fastapi.tiangolo.com) | Latest | Web framework |
| [Groq LLM](https://groq.com) | Llama 3 | Xử lý hội thoại |
| [LangChain](https://python.langchain.com) | Latest | Framework AI Agent |
| [Pydantic](https://pydantic.dev) | V2 | Xác thực dữ liệu |
| [MariaDB](https://mariadb.org) | 10+ | Lưu dữ liệu đơn hàng & khách hàng |
| [dotenv](https://pypi.org/project/python-dotenv) | Latest | Quản lý biến môi trường |

### Frontend
- HTML / CSS / JS thuần  
- Gọi API qua `fetch('/chat')`  
- Giao diện “chat bubble” hiển thị sản phẩm và phản hồi  

---

## 🏗️ Kiến Trúc Hệ Thống

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ index.html│ │ chat.js  │ │ products.js │ │ cart.js │   │
│  └────┬─────┘  └────┬──────┘  └────┬─────┘  └────┬─────┘   │
│       │              │              │             │         │
│       └──────────────┴──────────────┴─────────────┘         │
│                          │                                  │
│                    Fetch API (HTTP)                         │
└──────────────────────────┼──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    FASTAPI BACKEND                          │
│  ┌────────────────────────────────────────────────────┐     │
│  │  main.py - Agent Executor & Routes                │     │
│  │  • POST /chat                                     │     │
│  │  • OPTIONS /chat (CORS)                           │     │
│  │  • Session & Message Management                   │     │
│  └────┬───────────────────────────┬────────────────┬──┘     │
│       │                           │                │        │
│  ┌────▼─────┐  ┌─────────────────▼──┐  ┌─────────▼──────┐ │
│  │ LangChain│  │ Tools             │  │ Database       │ │
│  │ Agent    │  │ classify_customer │  │ MariaDB        │ │
│  │          │  │ create_order      │  │ (orders, users)│ │
│  │          │  │ save_consultation │  │                │ │
│  └──────────┘  └───────────────────┘  └──────────────────┘ │
└────────────────────────────────────────────────────────────┘
```

---

## 📦 Cài Đặt

### Yêu Cầu
- Python ≥ 3.12  
- MariaDB ≥ 10  
- [Groq API Key](https://console.groq.com/keys)  

### Bước 1: Clone Repository
```bash
git clone https://github.com/antruong2004/Agenttt.git
cd Agenttt
```

### Bước 2: Tạo Virtual Environment
```bash
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
```

### Bước 3: Cài Dependencies
```bash
pip install fastapi uvicorn langchain langchain-groq pydantic mysql-connector-python python-dotenv
```

### Bước 4: Tạo Database & .env
**File `.env`:**
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_DATABASE=chatdb
API_KEY=your_groq_api_key
MODEL=llama3-8b-8192
```

### Bước 5: Chạy Server
```bash
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

---

## 🚀 Sử Dụng

### Test API
```bash
curl -X POST "http://localhost:8000/chat"   -H "Content-Type: application/json"   -d '{"input": "Tôi muốn mua áo sơ mi trắng size M"}'
```

### Flow Hoạt Động
1. Khách chat → AI gợi ý sản phẩm.  
2. AI thêm sản phẩm vào giỏ.  
3. AI hỏi thông tin khách → lưu DB.  
4. Nếu khách cần tư vấn → đặt lịch tự động.  

---

## 📖 API Documentation
- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)  
- **Endpoints:**
  - `POST /chat`: Xử lý hội thoại.  
  - `OPTIONS /chat`: Preflight CORS.  

---

## 📚 Tài Liệu
- [LangChain Tools Setup](docs/LANGCHAIN_SETUP.md)  
- [Database Schema](docs/DB_SCHEMA.md)  
- [API Guide](docs/API_GUIDE.md)

---

---

## 🤝 Đóng Góp
1. Fork repository  
2. Tạo branch mới (`feature/atshop-ai`)  
3. Commit (`git commit -m "Add AI Sales Assistant feature"`)  
4. Push & tạo Pull Request  

---

## 📄 License
MIT License — xem file LICENSE để biết chi tiết.

---

## 👨‍💻 Tác Giả
**An Trương**  
- GitHub: [@antruong2004](https://github.com/antruong2004)  
- Email: antruongg004@gmail.com  

🙏 **Acknowledgments**
- [Groq](https://groq.com) — Nền tảng LLM tốc độ cao.  
- [LangChain](https://python.langchain.com) — Framework Agent AI.  
- [FastAPI](https://fastapi.tiangolo.com) — Backend hiệu năng cao.  
- [AT Shop Vietnam](https://atshop.vn) — Đối tác ứng dụng thực tế.

⭐ Nếu project này hữu ích, đừng quên **thả 1⭐ trên GitHub nhé!**

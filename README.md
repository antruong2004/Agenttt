🧠 AT Shop Vietnam — AI Sales Assistant

Nền tảng AI Tư Vấn & Đặt Hàng Tự Động Cho Thương Mại Điện Tử

Tích hợp AI thông minh giúp tự động tư vấn, phân loại khách hàng, đặt lịch tư vấn và lưu đơn hàng trực tiếp vào hệ thống MariaDB của AT Shop Vietnam.

🎯 GIỚI THIỆU

AT Shop AI Assistant là hệ thống chatbot tư vấn bán hàng thông minh, được phát triển dành riêng cho thương mại điện tử AT Shop Vietnam.
Ứng dụng Groq LLM (Llama 3) kết hợp với LangChain, chatbot có thể:

Tư vấn sản phẩm (quần áo, phụ kiện, giày dép, v.v.)

Gợi ý mặt hàng phù hợp nhu cầu

Phân loại khách hàng (tiềm năng, quan tâm, không quan tâm)

Ghi nhận thông tin và lưu đơn hàng

Hẹn lịch tư vấn online với đội ngũ hỗ trợ

💬 Trải nghiệm mua sắm tự động – nhanh – thân thiện.

✨ TÍNH NĂNG
🤖 1. Tư vấn sản phẩm tự động

Chào hỏi, phân tích nhu cầu và gợi ý sản phẩm nổi bật.

Hiển thị thông tin: tên, giá, mô tả, tag (“New Arrival”, “Best Seller”, “Hot Trend”).

🛍️ 2. Xử lý đơn hàng

Thêm, sửa, xóa sản phẩm trong giỏ hàng.

Hiển thị tổng tiền và xác nhận đặt hàng.

📇 3. Thu thập thông tin khách hàng

Tự động hỏi: Tên, SĐT, Địa chỉ, Email (nếu có).

Xác nhận thông tin trước khi lưu.

💾 4. Lưu dữ liệu vào database

Gọi tool create_order để lưu đơn hàng.

Gọi tool save_potential_customer để ghi nhận khách tiềm năng.

Dữ liệu được lưu vào bảng orders, potential_customers, consultations.

💬 5. Phân loại khách hàng tự động

Dựa trên ngữ cảnh hội thoại, AI gán nhãn:

🟢 Tiềm năng

🟡 Quan tâm

🔴 Không quan tâm

📅 6. Đặt lịch tư vấn online

Khi khách cần được hỗ trợ thêm, AI gợi ý đặt lịch tư vấn.

Lưu lịch qua tool save_consultation_schedule_tool với thời gian và kênh tư vấn (Zalo/Zoom).

🛠️ CÔNG NGHỆ
Công nghệ	Mục đích
Python 3.12+	Ngôn ngữ backend
FastAPI	Framework API
Uvicorn	ASGI server
LangChain + Groq LLM (Llama3)	AI hội thoại & công cụ gọi hàm
Pydantic	Xác thực dữ liệu
MariaDB	Lưu trữ dữ liệu khách hàng, đơn hàng
dotenv	Quản lý biến môi trường
Frontend

HTML / CSS / JS thuần

Gọi API qua fetch("/chat")

Giao diện “chat-bubble” hiện đại

🏗️ KIẾN TRÚC HỆ THỐNG
┌──────────────────────────────────────────┐
│              FRONTEND (User)             │
│   - index.html                           │
│   - chat.js                              │
│   - product-list.js                      │
└──────────────────────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│          FASTAPI BACKEND (Server)        │
│ main.py                                  │
│   ├── /chat (POST)                       │
│   ├── LangChain AgentExecutor             │
│   ├── Tools:                             │
│   │   • classify_customer                 │
│   │   • create_order                      │
│   │   • save_potential_customer           │
│   │   • save_consultation_schedule_tool   │
│   └── Database connection (MariaDB)       │
└──────────────────────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────┐
│               DATABASE (MariaDB)         │
│ Tables:                                  │
│   - orders                               │
│   - potential_customers                  │
│   - consultations                        │
│   - messages                             │
└──────────────────────────────────────────┘

📦 CÀI ĐẶT
Yêu cầu hệ thống

Python ≥ 3.12

MariaDB hoặc MySQL 10+

Groq API Key

Bước 1: Clone dự án
git clone https://github.com/antruong2004/Agenttt.git
cd atshop-ai-assistant

Bước 2: Tạo môi trường ảo
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac

Bước 3: Cài đặt dependencies
pip install fastapi uvicorn langchain langchain-groq mysql-connector-python python-dotenv pydantic

Bước 4: Tạo file .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_DATABASE=your_database
API_KEY=your_groq_api_key
MODEL=llama3-8b-8192

Bước 5: Chạy server
uvicorn server:app --reload --port 8000

🚀 SỬ DỤNG
Ví dụ 1: Chat tư vấn sản phẩm
curl -X POST "http://localhost:8000/chat" \
  -H "Content-Type: application/json" \
  -d '{"input": "Tôi muốn mua áo sơ mi trắng size M"}'

Ví dụ 2: Đặt lịch tư vấn
curl -X POST "http://localhost:8000/chat" \
  -H "Content-Type: application/json" \
  -d '{"input": "Tôi muốn được tư vấn thêm về sản phẩm"}'

📖 API DOCUMENTATION

POST /chat: Gửi tin nhắn đến AI
Body: { "input": "Tin nhắn của khách", "session_id": "uuid" }
Trả về: { "output": "Phản hồi từ AI", "session_id": "uuid" }

GET /docs: Swagger UI để test trực tiếp API

👨‍💻 TÁC GIẢ

An Trương — Đại Nam University
📧 Email: antruongg004@gmail.com

💻 GitHub: @antruong2004

📄 LICENSE

MIT License — Tự do sử dụng, chia sẻ, và cải tiến.

✅ AI Agent của AT Shop Vietnam

Giúp tự động hóa quy trình bán hàng – tư vấn – chăm sóc khách hàng — tất cả trong một hệ thống.

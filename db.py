import mysql.connector
from mysql.connector import Error
import os, logging, re
from datetime import datetime
from dotenv import load_dotenv
from datetime import timedelta

# ==========================
# 🔧 Cấu hình & Logging
# ==========================
load_dotenv()
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

# ==========================
# 🔗 Kết nối Database
# ==========================
def get_connection():
    """Tạo kết nối tới MariaDB/MySQL dựa trên biến môi trường."""
    try:
        conn = mysql.connector.connect(
            host=os.getenv("DB_HOST"),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASS"),
            database=os.getenv("DB_NAME"),
            port=int(os.getenv("DB_PORT", 3306)),
            charset="utf8mb4",
            autocommit=False,
            connection_timeout=10,
        )
        return conn
    except Error as e:
        logger.error(f"❌ Lỗi kết nối MariaDB: {e}")
        return None

# ==========================
# 🧱 Khởi tạo bảng
# ==========================
def init_tables():
    """Tạo các bảng cần thiết nếu chưa có."""
    conn = get_connection()
    if not conn:
        logger.error("❌ Không thể kết nối DB khi khởi tạo bảng.")
        return False

    try:
        cursor = conn.cursor()

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                order_id VARCHAR(50) UNIQUE,
                customer_name VARCHAR(100),
                phone VARCHAR(20),
                email VARCHAR(100),
                address VARCHAR(255),
                product VARCHAR(255),
                quantity INT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS potential_customers (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100),
                phone VARCHAR(20) UNIQUE,
                email VARCHAR(100),
                address VARCHAR(255),
                note TEXT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS consultations (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100),
                email VARCHAR(100),
                phone VARCHAR(20),
                consultation_time DATETIME NULL,
                note TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        conn.commit()
        logger.info("✅ Các bảng DB đã được khởi tạo hoặc tồn tại sẵn.")
        return True

    except Error as e:
        logger.error(f"❌ Lỗi khi tạo bảng: {e}")
        return False
    finally:
        if conn.is_connected():
            cursor.close()
            conn.close()

# ==========================
# ⏰ Chuẩn hóa chuỗi thời gian nhập từ người dùng
# ==========================
def parse_consultation_time(raw_time: str) -> str:
    """
    Chuyển chuỗi tiếng Việt (vd: '12h ngày 21/10/2025', '10:30 21/10/2025') → 'YYYY-MM-DD HH:MM:SS'
    """
    if not raw_time or not raw_time.strip():
        return datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    raw_time = raw_time.strip().lower()

    # '12h ngày 21/10/2025' hoặc '12h 21/10/2025'
    match_h = re.search(r"(\d{1,2})h(?:\s*ngày)?\s*(\d{1,2})/(\d{1,2})/(\d{4})", raw_time)
    if match_h:
        hour, day, month, year = match_h.groups()
        return f"{year}-{month.zfill(2)}-{day.zfill(2)} {hour.zfill(2)}:00:00"

    # '12:00 ngày 21/10/2025'
    match_full_word = re.search(r"(\d{1,2}):(\d{2})\s*ngày\s*(\d{1,2})/(\d{1,2})/(\d{4})", raw_time)
    if match_full_word:
        hour, minute, day, month, year = match_full_word.groups()
        return f"{year}-{month.zfill(2)}-{day.zfill(2)} {hour.zfill(2)}:{minute.zfill(2)}:00"

    # '10:00 21/10/2025'
    match_full = re.search(r"(\d{1,2}):(\d{2})\s*(\d{1,2})/(\d{1,2})/(\d{4})", raw_time)
    if match_full:
        hour, minute, day, month, year = match_full.groups()
        return f"{year}-{month.zfill(2)}-{day.zfill(2)} {hour.zfill(2)}:{minute.zfill(2)}:00"

    # '15h' hoặc '10:30'
    match_hour = re.search(r"(\d{1,2})[:h](\d{0,2})", raw_time)
    if match_hour:
        hour, minute = match_hour.groups()
        minute = minute if minute else "00"
        return f"{datetime.now().strftime('%Y-%m-%d')} {hour.zfill(2)}:{minute.zfill(2)}:00"

        # Thử nhận cụm 'sáng mai', 'chiều nay'...
    if re.search(r"(sáng|chiều|tối|mai|nay)", raw_time):
        return parse_vietnamese_time_phrase(raw_time)

    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")



def parse_vietnamese_time_phrase(raw_time: str) -> str:
    """
    Nhận dạng cụm 'sáng mai', 'chiều nay', 'tối mai' → chuyển sang datetime MySQL hợp lệ.
    """
    raw_time = raw_time.strip().lower()
    now = datetime.now()

    # Nếu có "mai" → cộng 1 ngày
    if "mai" in raw_time:
        now += timedelta(days=1)

    # Giờ mặc định: sáng 9h
    hour = 9
    if "trưa" in raw_time:
        hour = 12
    elif "chiều" in raw_time:
        hour = 15
    elif "tối" in raw_time:
        hour = 19

    # Nếu có dạng cụ thể (vd: '10h sáng mai')
    match_h = re.search(r"(\d{1,2})h", raw_time)
    if match_h:
        hour = int(match_h.group(1))

    return now.replace(hour=hour, minute=0, second=0, microsecond=0).strftime("%Y-%m-%d %H:%M:%S")



# ==========================
# 👤 Lưu hoặc cập nhật khách hàng tiềm năng
# ==========================
def add_potential_customer(name, phone, email=None, address=None, note=None):
    """Lưu hoặc cập nhật khách hàng tiềm năng."""
    conn, cursor = None, None
    try:
        conn = get_connection()
        if not conn:
            return False

        cursor = conn.cursor()
        cursor.execute("SELECT id FROM potential_customers WHERE phone = %s", (phone,))
        existing = cursor.fetchone()

        if existing:
            cursor.execute("""
                UPDATE potential_customers
                SET 
                    name = COALESCE(NULLIF(%s, ''), name),
                    email = COALESCE(NULLIF(%s, ''), email),
                    address = COALESCE(NULLIF(%s, ''), address),
                    note = COALESCE(NULLIF(%s, ''), note)
                WHERE phone = %s
            """, (name, email, address, note, phone))
            logger.info(f"🔄 Cập nhật khách hàng: {name or '(chưa rõ)'} ({phone})")
        else:
            cursor.execute("""
                INSERT INTO potential_customers (name, phone, email, address, note, created_at)
                VALUES (%s, %s, %s, %s, %s, NOW())
            """, (name, phone, email, address, note))
            logger.info(f"🆕 Thêm khách hàng mới: {name or '(chưa rõ)'} ({phone})")

        conn.commit()
        return True

    except Error as e:
        if conn:
            conn.rollback()
        logger.error(f"❌ Lỗi khi lưu khách hàng tiềm năng: {e}")
        return False
    finally:
        if cursor:
            cursor.close()
        if conn and conn.is_connected():
            conn.close()

# ==========================
# 📅 Lưu lịch tư vấn
# ==========================
def save_consultation_to_db(name, phone, email, consultation_time, note="", address=""):
    """Lưu lịch tư vấn, tự động cập nhật/ thêm khách hàng tiềm năng."""
    conn, cursor = None, None
    try:
        conn = get_connection()
        if not conn:
            return False

        cursor = conn.cursor()

        consultation_time = parse_consultation_time(consultation_time)

        cursor.execute("SELECT id FROM potential_customers WHERE phone=%s", (phone,))
        existing = cursor.fetchone()

        if not existing:
            cursor.execute("""
                INSERT INTO potential_customers (name, phone, email, address, note, created_at)
                VALUES (%s, %s, %s, %s, %s, NOW())
            """, (name, phone, email, address, "Tạo tự động khi đặt lịch tư vấn"))
            logger.info(f"🆕 Đã thêm khách hàng mới: {name} ({phone})")
        else:
            cursor.execute("""
                UPDATE potential_customers
                SET name = COALESCE(NULLIF(%s, ''), name),
                    email = COALESCE(NULLIF(%s, ''), email),
                    address = COALESCE(NULLIF(%s, ''), address),
                    note = 'Tạo tự động khi đặt lịch tư vấn'
                WHERE phone = %s
            """, (name, email, address, phone))

        cursor.execute("""
            INSERT INTO consultations (name, phone, email, consultation_time, note, created_at)
            VALUES (%s, %s, %s, %s, %s, NOW())
        """, (name, phone, email, consultation_time, note))

        conn.commit()
        logger.info(f"✅ Lưu lịch tư vấn thành công: {name} ({phone}) - {consultation_time}")
        return True

    except Exception as e:
        if conn:
            conn.rollback()
        logger.error(f"❌ Lỗi khi lưu lịch tư vấn: {e}")
        return False
    finally:
        if cursor:
            cursor.close()
        if conn and conn.is_connected():
            conn.close()

# ==========================
# 🚀 Test nhanh
# ==========================
if __name__ == "__main__":
    init_tables()
    print("✅ DB khởi tạo thành công.")
    add_potential_customer("Trương Văn An", "0123456789", "antruong@gmail.com", "109 Nguyễn Văn Lộc", "Khách tiềm năng")
    save_consultation_to_db("Trương Văn An", "0123456789", "antruong@gmail.com", "12h ngày 21/10/2025", "Tư vấn laptop", "109 Nguyễn Văn Lộc")

@echo off
echo ===============================
echo 🚀 Auto Push to GitHub - Agent_AI
echo ===============================

REM Xóa remote cũ nếu có
git remote remove origin 2>nul

REM Thêm remote mới
git remote add origin https://github.com/antruong2004/Agentt_AI.git

REM Thêm tất cả thay đổi
git add .

REM Tạo commit tự động
set /p msg="Nhập nội dung commit (hoặc Enter để mặc định): "
if "%msg%"=="" set msg=🔄 Update project automatically
git commit -m "%msg%"

REM Đặt branch chính
git branch -M main

REM Push lên GitHub
git push -u origin main --force

echo.
echo ✅ Code đã được đẩy lên GitHub thành công!
pause

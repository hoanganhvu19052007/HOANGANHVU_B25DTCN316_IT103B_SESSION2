let userName = prompt(` Nhập tên người dùng: `).toLocaleUpperCase();

let admin = prompt(`Nhập vai trò (admin, student or guest) `);

let balance = prompt("Nhập vào số dư tài khoản của thẻ");

let statusBook = prompt(
  ` Nhập "true" nếu đang hoạt động, nếu không thì để trống`,
);

let dayBook = prompt(` Số ngày quá hạn trả sách`);

console.log(`------HỆ THỐNG MƯỢN TRẢ------ `);
console.log(` Tên người dùng: ${userName}`);

switch (admin) {
  case "admin":
    console.log(`Quyền hạn: Chào Admin, bạn có toàn quyền hệ thống `);
    break;
  case "student":
    console.log(`Quyền hạn: Chào sinh viên, bạn có thể mượn sách`);
    break;
  case "guest":
    console.log(`Quyền hạn: Chào khách, bạn chỉ có thể đọc tại chỗ `);
    break;
  default:
    console.log(`Quyền hạn: Lỗi. Vai trò không hợp lệ`);
    break;
}

if (
  (userName != "" && "student") ||
  ("admin" && balance != 0 && statusBook == true)
) {
  console.log(`Kết quả mượn: Được phép mượn sách`);
} else {
  console.log(`Kết quả mượn Yêu cầu bị từ chối `);
}

if (dayBook == 0) {
  console.log(`Tình trạng trả sách: Cảm ơn bạn đã trả đúng hạn. `);
} else {
  console.log(`Tình trạng trả sách: Quá hạn ${dayBook} ngày`);
}

if (dayBook == 0) {
  console.log(`Tiền phạt: 0 VNĐ `);
} else if (dayBook <= 5) {
  dayBook = dayBook * 5000;
  console.log(`Tiền phạt: ${dayBook} VNĐ`);
} else if (dayBook <= 10) {
  dayBook = dayBook * 10000;
  console.log(`Tiền phạt: ${dayBook} VNĐ`);
} else {
  console.log(`Tiền phạt: 200000 VNĐ`);
  console.log(` TÀI KHOẢN BỊ KHÓA`);
}

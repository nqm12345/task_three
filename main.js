import { addUser, getAllUsers, saveUsersToFile, loadUsersFromFile } from "./userService.js";

// B1: Load dữ liệu có sẵn
loadUsersFromFile();

// B2: Nếu chưa có thì thêm 3 user mẫu
if (getAllUsers().length === 0) {
  addUser({ name: "Nguyễn Văn A", age: 19, city: "Hà Nội", email: "nva@gmail.com" });
  addUser({ name: "Nguyễn Văn B", age: 20, city: "Hà Nam", email: "nvb@gmail.com" });
  addUser({ name: "Nguyễn Văn C", age: 21, city: "Bắc Ninh", email: "nvc@gmail.com" });

  // Lưu xuống file Excel
  saveUsersToFile();
  console.log("Đã thêm và lưu 3 user mẫu vào users.xlsx.");
} else {
  console.log("Users đã tồn tại trong file, không thêm mới.");
}

// B3: Đọc lại và in danh sách
const users = loadUsersFromFile();
console.log("Danh sách user:", users);

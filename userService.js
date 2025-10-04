import fs from "fs";
import path from "path";
import XLSX from "xlsx";

const dataDir = path.join(".", "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const dataFile = path.join(dataDir, "users.xlsx");

// Biến lưu danh sách user
let users = [];

/**
 * Đọc danh sách từ file Excel
 */
export const loadUsersFromFile = () => {
  if (fs.existsSync(dataFile)) {
    const workbook = XLSX.readFile(dataFile);
    const sheet = workbook.Sheets["Users"];
    if (sheet) {
      users = XLSX.utils.sheet_to_json(sheet);
    } else {
      users = [];
    }
  } else {
    users = [];
  }
  return users;
};

/**
 * Lưu danh sách vào file Excel
 */
export const saveUsersToFile = () => {
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(users);
  XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
  XLSX.writeFile(workbook, dataFile);
};

/**
 * Thêm user mới
 */
export const addUser = (user) => {
  const { name, age, city, email } = user;
  if (!name || !age || !city || !email) {
    return { message: "Vui lòng nhập đầy đủ dữ liệu" };
  }

  let idNew = 1;
  if (users.length > 0) {
    const maxId = Math.max(...users.map((u) => u.id));
    idNew = maxId + 1;
  }

  const newUser = { id: idNew, name, age, city, email };
  users.push(newUser);
  return newUser;
};

/**
 * Lấy toàn bộ user
 */
export const getAllUsers = () => {
  return users;
};

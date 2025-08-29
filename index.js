// Bài tập 1
let luongMotNgay = 100000;
let soNgayLam = parseInt(prompt("Nhập số ngày làm:"));
let tongLuong = luongMotNgay * soNgayLam;
alert("Tổng lương: " + tongLuong + " VNĐ");

// Bài tập 2
let so1 = parseFloat(prompt("Nhập số 1:"));
let so2 = parseFloat(prompt("Nhập số 2:"));
let so3 = parseFloat(prompt("Nhập số 3:"));
let so4 = parseFloat(prompt("Nhập số 4:"));
let so5 = parseFloat(prompt("Nhập số 5:"));
let tong1 = so1 + so2 + so3 + so4 + so5;
let giaTriTrungBinh = tong1 / 5;
alert("Giá trị trung bình: " + giaTriTrungBinh);

// Bài tập 3
let tiGia = 23500;
let soTienUSD = parseInt(prompt("Nhập số tiền USD:"));
let soTienVND = soTienUSD * tiGia;
alert("Số tiền quy đổi: " + soTienVND + " VNĐ");

// Bài tập 4
let dai = parseFloat(prompt("Nhập chiều dài:"));
let rong = parseFloat(prompt("Nhập chiều rộng:"));
let dienTich = dai * rong;
let chuVi = (dai + rong) * 2;
alert("Diện tích: " + dienTich + "\nChu vi: " + chuVi);

// Bài tập 5
let so = parseInt(prompt("Nhập số có 2 chữ số:"));
let hangDonVi = so % 10;
let hangChuc = Math.floor(so / 10);
let tong2 = hangDonVi + hangChuc;
alert("Tổng 2 ký số: " + tong2);

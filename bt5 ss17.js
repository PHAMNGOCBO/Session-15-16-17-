// Lấy các phần tử từ DOM
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

// Gắn sự kiện click cho nút
loginBtn.addEventListener("click", function() {
  // Lấy giá trị người dùng nhập
  const username = usernameInput.value;
  const password = passwordInput.value;

  // Kiểm tra điều kiện
  if (username === "huanrose@gmail.com" && password === "123456") {
    alert("Đăng nhập thành công!");
  } else {
    alert("Đăng nhập thất bại!");
  }
});

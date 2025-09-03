const display = document.getElementById("display");
const buttons = document.querySelectorAll("#calculator button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      display.value = "";
    } 
    else if (value === "=") {
      try {
        // Kiểm tra chia cho 0
        if (display.value.includes("/0")) {
          alert("Lỗi: Không thể chia cho 0");
          display.value = "";
        } else {
          display.value = eval(display.value); // Tính toán
        }
      } catch {
        alert("Biểu thức không hợp lệ");
        display.value = "";
      }
    } 
    else {
      display.value += value; // Thêm số hoặc phép toán vào màn hình
    }
  });
});

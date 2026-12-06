let a = Number(prompt("Mời bạn nhập vào số a:"));
let b = Number(prompt("Mời bạn nhập vào số b:"));
let operator = prompt("Mời bạn nhập phép tính (+, -, *, /):");

let result;
let isValid = true;

if (Number.isNaN(a) || Number.isNaN(b)) {
  result = "Vui lòng nhập hai số hợp lệ!";
  isValid = false;
} else {
  switch (operator) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      if (b === 0) {
        result = "Không thể chia cho 0!";
        isValid = false;
      } else {
        result = a / b;
      }
      break;
    default:
      result = "Phép tính không hợp lệ! Vui lòng chọn +, -, *, /";
      isValid = false;
  }
}

if (isValid) {
  alert(`Kết quả: ${a} ${operator} ${b} = ${result}`);
} else {
  alert(result);
}
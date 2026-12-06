let weight = Number(prompt("Nhập cân nặng của bạn (kg):"));
let height = Number(prompt("Nhập chiều cao của bạn (m, ví dụ 1.7):"));

if (Number.isNaN(weight) || Number.isNaN(height) || weight <= 0 || height <= 0) {
  alert("Vui lòng nhập cân nặng (kg) và chiều cao (m) hợp lệ lớn hơn 0!");
} else {
  let bmi = weight / (height * height);
  let classification = "";

  if (bmi < 18.5) {
    classification = "Underweight (Thiếu cân)";
  } else if (bmi < 25) {
    classification = "Normal (Bình thường)";
  } else if (bmi < 30) {
    classification = "Overweight (Thừa cân)";
  } else {
    classification = "Obese (Béo phì)";
  }

  alert(`Chỉ số BMI của bạn là: ${bmi.toFixed(2)}\nPhân loại: ${classification}`);
}
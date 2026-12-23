
// ขั้นตอนที่ 1: ทดสอบการเชื่อมต่อ JavaScript
console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

// ขั้นตอนที่ 2: ประกาศตัวแปร
const fullName = "นายวุฒิภัทร อ่างศรี";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 2;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

// ขั้นตอนที่ 3: ฟังก์ชันคำนวณเกรด
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

// ทดสอบฟังก์ชันอย่างน้อย 5 คะแนน
console.log(getGrade(95)); // A
console.log(getGrade(75)); // B
console.log(getGrade(65)); // C
console.log(getGrade(50)); // F
console.log(getGrade(40)); // F

// ตรวจสอบค่าขอบของแต่ละเงื่อนไข
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

// ขั้นตอนที่ 4: วนลูปรายวิชาที่สนใจ
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}

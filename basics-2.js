// หาพื้นที่รูปสามเหลี่ยม

function calculateTriangleArea(base, height) {
    return (base * height) / 2;
}

// ตัวอย่างการใช้งาน
const base = 10;    // ความยาวฐาน
const height = 5;   // ความสูง
const area = calculateTriangleArea(base, height);
console.log(`พื้นที่สามเหลี่ยม = ${area} ตารางหน่วย`);
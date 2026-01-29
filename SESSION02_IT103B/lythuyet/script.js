let isActive = true;

let isActive_1 = "true";

console.log(typeof isActive);

console.log(typeof isActive_1);

let check = 5 == 5;

let check_v2 = 5 === "5";

let check_v3 = 5 != 4;

console.log(check);
console.log(check_v2);
console.log(check_v3);

let diem = 9;
let tuoi = 20;
if (diem > 9 || tuoi > 18) {
  console.log(`Đã đỗ đại học `);
} else {
  console.log(`Đã trượt đạt học `);
}

let day =10;

switch (day) {
    case 10:
        console.log(` Hôm nay là thứ 7`);
        
        break;

    default:
        break;
}
let number = prompt("Введите трёхзначное число");

if (isNaN(number)) {
  alert("Введите цифрами!");
} else {
  let a = number[0];
  let b = number[1];
  let c = number[2];

 
  if (a === b && b === c) {
    alert("Все цифры одинаковые");
  } else if (a === b || b === c || a === c) {
    alert("Есть одинаковые цифры");
  } else {
    alert("Все цифры разные");
  }
}
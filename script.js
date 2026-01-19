let son = +prompt("Qo'ylar sonini kiriting:");
let natija = "";

for (let i = 1; i <= son; i++) {
  for (let j = i; j <= i; j++) {
    if (j === 1) {
      natija += j + " qo'y.., ";
    } else {
      natija += j + " qo'ylar.., ";
    }
  }
}

console.log(natija);




let n = +(prompt("Kvadrat tomonini kiriting:"));

for (let i = 1; i <= n; i++) {
  let qator = "";

  for (let j = 1; j <= n; j++) {

    if (i === 1 || i === n || j === 1 || j === n || i === j) {
      qator += "◼️";
    } else {
      qator += "◻️";
    }
  }

  console.log(qator);
}

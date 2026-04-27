function formatResistor(ohm) {
  if (ohm >= 1000000) {
    return (ohm / 1000000) + " MΩ";
  } else if (ohm >= 1000) {
    return (ohm / 1000) + " kΩ";
  } else {
    return ohm + " Ω";
  }
}

function hitung() {

  let pita1 = parseFloat(document.getElementById("band1").value);
  let pita2 = parseFloat(document.getElementById("band2").value);
  let pengali = parseFloat(document.getElementById("multiplier").value);
  let toleransi = document.getElementById("tolerance").value;

  let nilaiOhm = ((pita1 * 10) + pita2) * pengali;

  let hasilFormat = formatResistor(nilaiOhm);
  
  document.getElementById("hasilTeks").innerText = hasilFormat + " ±" + toleransi + "%";
}

hitung();
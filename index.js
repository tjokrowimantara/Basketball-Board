

const counts = { angka1: 1, angka2: 0 }

function naik(idTarget){
  counts[idTarget]++;
  document.getElementById(idTarget).innerText = counts[idTarget]
}

function turun(idTarget){
  counts[idTarget]--;
  document.getElementById(idTarget).innerText = counts[idTarget]
}
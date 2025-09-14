document.getElementById("bmiForm").addEventListener("submit", function(e){
  e.preventDefault();

  let berat = parseFloat(document.getElementById("berat").value);
  let tinggi = parseFloat(document.getElementById("tinggi").value);

  if(isNaN(berat) || isNaN(tinggi) || berat <= 0 || tinggi <= 0){
    alert("Harap isi data dengan benar!");
    return;
  }

  let tinggiMeter = tinggi / 100;
  let bmi = berat / (tinggiMeter * tinggiMeter);
  let kategori = "";

  if(bmi < 18.5){
    kategori = "⚠️ Kurus";
  } else if(bmi >= 18.5 && bmi < 25){
    kategori = "✅ Normal";
  } else if(bmi >= 25 && bmi < 30){
    kategori = "⚡ Gemuk";
  } else {
    kategori = "🔥 Obesitas";
  }

  let hasil = document.getElementById("hasil");
  hasil.style.display = "block";
  hasil.innerHTML = `BMI Anda: <span style="color:#00ffcc">${bmi.toFixed(2)}</span> <br> Status: ${kategori}`;
});

document.getElementById("bmiForm").addEventListener("reset", function(){
  document.getElementById("hasil").style.display = "none";
});

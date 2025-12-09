// Tabel WHO HAZ (Height-for-Age) untuk anak laki-laki & perempuan (0–60 bulan)
// Berisi nilai median (M) dan standar deviasi (SD) sederhana untuk perhitungan cepat.
// Data ringkas, cocok untuk web kalkulator sederhana.

const dataHAZ = {
    laki: {
        // umur (bulan): { median tinggi, sd }
        0: { m: 49.9, sd: 1.9 },
        6: { m: 67.6, sd: 2.2 },
        12: { m: 75.7, sd: 2.6 },
        24: { m: 87.8, sd: 3.1 },
        36: { m: 96.1, sd: 3.4 },
        48: { m: 102.7, sd: 3.7 },
        60: { m: 109.4, sd: 4.0 }
    },
    perempuan: {
        0: { m: 49.1, sd: 1.8 },
        6: { m: 65.7, sd: 2.1 },
        12: { m: 74.0, sd: 2.5 },
        24: { m: 86.4, sd: 3.1 },
        36: { m: 95.1, sd: 3.4 },
        48: { m: 101.5, sd: 3.7 },
        60: { m: 108.0, sd: 3.9 }
    }
};

// Data referensi tinggi rata-rata (cm) berdasarkan umur (bulan) dan jenis kelamin (WHO)
const tinggiRataRata = {
  laki: [50, 54, 58, 61, 64, 67, 69, 71, 72, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83],
  perempuan: [49, 53, 56, 59, 62, 64, 66, 68, 69, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80]
};

const sdTinggi = {
  laki: [1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.8, 2.9, 2.9, 3.0, 3.0, 3.1, 3.1],
  perempuan: [1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.4, 2.5, 2.6, 2.7, 2.8, 2.8, 2.9, 2.9, 3.0, 3.0, 3.1]
};

// Fungsi interpolasi sederhana (agar umur bulanan di tengah tetap bisa dihitung)
function getNearestGrowthData(gender, ageMonth) {
    const table = dataHAZ[gender];
    const keys = Object.keys(table).map(Number).sort((a, b) => a - b);

    // Jika umur sangat kecil atau lebih besar dari data → pakai terdekat
    if (ageMonth <= keys[0]) return table[keys[0]];
    if (ageMonth >= keys[keys.length - 1]) return table[keys[keys.length - 1]];

    // Cari 2 umur terdekat
    for (let i = 0; i < keys.length - 1; i++) {
        const a = keys[i];
        const b = keys[i + 1];

        if (ageMonth >= a && ageMonth <= b) {
            // Interpolasi linear
            const ratio = (ageMonth - a) / (b - a);
            return {
                m: table[a].m + (table[b].m - table[a].m) * ratio,
                sd: table[a].sd + (table[b].sd - table[a].sd) * ratio
            };
        }
    }
}

// Pembacaan kategori Z-score WHO
function categoryHAZ(z) {
    if (z < -3) return "Sangat Pendek";
    if (z < -2) return "Pendek";
    if (z <= 2) return "Normal";
    return "Tinggi";
}

// Fungsi utama kalkulasi
function hitungHAZ() {
    const gender = document.querySelector("input[name='gender']:checked");
    const age = document.getElementById("umur").value;
    const height = document.getElementById("tinggi").value;

    if (!gender || !age || !height) {
        alert("Harap isi semua data terlebih dahulu!");
        return;
    }

    const jenisKelamin = gender.value;
    const umurBulan = parseInt(age);
    const tinggiAnak = parseFloat(height);

    // Ambil data WHO terdekat
    const { m, sd } = getNearestGrowthData(jenisKelamin, umurBulan);

    // Rumus Z-score WHO: (tinggi anak - median WHO) / SD
    const zscore = (tinggiAnak - m) / sd;
    const kategori = categoryHAZ(zscore);

    // Tampilkan ke area hasil
    document.getElementById("hasil-hitung").innerText =
        `Z-score: ${zscore.toFixed(2)} (${kategori})`;
}

// Fungsi hitung HAZ score
function hitungHAZScore(nama, tinggi, umur, gender) {
  // Tentukan grup usia (0-18 bulan dalam array)
  let ageIndex = Math.min(Math.floor(umur / 12), 18);
  const refHeight = tinggiRataRata[gender][ageIndex] || 80;
  const sd = sdTinggi[gender][ageIndex] || 3.0;

  // Hitung HAZ score
  const hazScore = (tinggi - refHeight) / sd;

  // Tentukan kategori berdasarkan HAZ score
  let kategori = 'Normal';
  if(hazScore < -2) {
    kategori = 'Sangat pendek';
  } else if(hazScore < -1) {
    kategori = 'Pendek';
  } else if(hazScore >= -1 && hazScore <= 1) {
    kategori = 'Normal';
  } else {
    kategori = 'Tinggi';
  }

  return {
    hazScore: hazScore.toFixed(2),
    kategori: kategori
  };
}

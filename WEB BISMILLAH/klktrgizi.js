// Initialize gender
let gender = 'laki';

// Function to calculate daily nutritional needs
function calculateGizi({ umur, berat, gender }) {
  let kalori, protein, kalsium, besi;

  // Example calculation logic
  if (umur < 12) {
    kalori = berat * 100; // 100 kcal per kg for infants
    protein = berat * 1.5; // 1.5 g protein per kg
    kalsium = 400; // Fixed value for infants
    besi = 7; // Fixed value for infants
  } else if (umur < 36) {
    kalori = berat * 80; // 80 kcal per kg for toddlers
    protein = berat * 1.2; // 1.2 g protein per kg
    kalsium = 600; // Fixed value for toddlers
    besi = 10; // Fixed value for toddlers
  } else {
    kalori = berat * 70; // 70 kcal per kg for older children
    protein = berat * 1.0; // 1.0 g protein per kg
    kalsium = 800; // Fixed value for older children
    besi = 12; // Fixed value for older children
  }

  // Optional: Adjust calculations based on gender if needed
  if (gender === 'perempuan') {
    protein *= 0.9; // Slightly lower protein requirement for girls
  }

  return {
    kalori: Math.round(kalori),
    protein: Math.round(protein),
    kalsium: Math.round(kalsium),
    besi: Math.round(besi)
  };
}

// Event listeners for gender buttons
const gLaki = document.getElementById('g-laki');
const gPerempuan = document.getElementById('g-perempuan');

gLaki.addEventListener('click', () => {
  gender = 'laki';
  gLaki.classList.add('active');
  gPerempuan.classList.remove('active');
});

gPerempuan.addEventListener('click', () => {
  gender = 'perempuan';
  gPerempuan.classList.add('active');
  gLaki.classList.remove('active');
});

// Event listener for the "Hitung" button
document.getElementById('hitung').addEventListener('click', () => {
  const umur = parseInt(document.getElementById('umur').value) || 0;
  const berat = parseFloat(document.getElementById('berat').value) || 0;

  const res = calculateGizi({ umur, berat, gender });
  
  // Update results with units
  document.getElementById('res-kalori').textContent = res.kalori !== undefined ? `${res.kalori} kcal` : '- kcal';
  document.getElementById('res-protein').textContent = res.protein !== undefined ? `${res.protein} gram` : '- gram';
  document.getElementById('res-kalsium').textContent = res.kalsium !== undefined ? `${res.kalsium} gram` : '- gram';
  document.getElementById('res-besi').textContent = res.besi !== undefined ? `${res.besi} gram` : '- gram';

  document.querySelectorAll('.bullet').forEach(b => {
    const k = b.dataset.k;
    const val = (k === 'kalori') ? res.kalori : (k === 'protein') ? res.protein : (k === 'kalsium') ? res.kalsium : res.besi;
    if (val !== undefined && Number(val) > 0) b.classList.add('active'); else b.classList.remove('active');
  });
});
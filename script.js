/**
 * DATABASE MATA KULIAH - UNWIKU TEKNIK SIPIL
 * Data disesuaikan dengan dokumen resmi kurikulum.
 */
const matkulPerSemester = {
  "Semester 1": {
    TKS18101: { nama: "Fisika Teknik I", sks: 2 },
    TKS18102: { nama: "Ilmu Ukur Tanah", sks: 2 },
    TKS18103: { nama: "Statistik & Probabilitas", sks: 2 },
    TKS18104: { nama: "Matematika I", sks: 4 },
    TKS18105: { nama: "Analisis Struktur I", sks: 3 },
    TKS18106: { nama: "Gambar Struktur Bangunan I", sks: 2 },
    UNG18101: { nama: "Bahasa Indonesia", sks: 2 },
    UNG18102: { nama: "Pendidikan Pancasila", sks: 2 },
    UNG18103: { nama: "Bahasa Inggris Teknik", sks: 2 },
  },
  "Semester 2": {
    TKS18201: { nama: "Fisika Teknik II", sks: 2 },
    TKS18202: { nama: "Mekanika Fluida dan Hidraulika I", sks: 2 },
    TKS18203: { nama: "Dasar-Dasar Rekayasa Transportasi", sks: 2 },
    TKS18204: { nama: "Matematika II", sks: 3 },
    TKS18205: { nama: "Mekanika Bahan", sks: 3 },
    TKS18206: { nama: "Gambar Struktur Bangunan II", sks: 2 },
    TKS18207: { nama: "Pemprograman Komputer", sks: 2 },
    TKS18208: { nama: "Rekayasa Lingkungan", sks: 2 },
    UNG18104: { nama: "Pendidikan Kewarganegaraan", sks: 2 },
    TKS18603: { nama: "Pengelolaan Alat Berat", sks: 2 },
    TKS18609: { nama: "Manajemen Proyek", sks: 2 },
  },
  "Semester 3": {
    TKS18301: { nama: "Mekanika Tanah I", sks: 2 },
    TKS18302: { nama: "Mekanika Fluida dan Hidraulika II", sks: 2 },
    TKS18304: { nama: "Matematika III", sks: 3 },
    TKS18305: { nama: "Analisis Struktur II", sks: 3 },
    TKS18308: { nama: "Rekayasa Lalu Lintas", sks: 2 },
    TKS18509: { nama: "Jalan Rel", sks: 2 },
    TKS18407: { nama: "Struktur Baja I", sks: 2 },
    TKS18507: { nama: "Struktur Baja II", sks: 2 },
    TKS18502: { nama: "Geometri Jalan Raya", sks: 2 },
    TKS18503: { nama: "Drainase", sks: 2 },
    TKS18501: { nama: "Aspek Hukum Pembangunan", sks: 2 },
  },
  "Semester 4": {
    TKS18401: { nama: "Mekanika Tanah II", sks: 2 },
    TKS18402: { nama: "Estimasi Biaya", sks: 2 },
    TKS18403: { nama: "Teknologi Beton", sks: 2 },
    TKS18404: { nama: "Matematika IV", sks: 2 },
    TKS18405: { nama: "Analisis Struktur III", sks: 3 },
    TKS18406: { nama: "Desain Pondasi I", sks: 2 },
    TKS18408: { nama: "Struktur Beton Bertulang I", sks: 2 },
    TKS18409: { nama: "Struktur Kayu", sks: 2 },
    TKS18610: { nama: "Manajemen Lalu-lintas", sks: 2 },
    TKS18604: { nama: "Pelabuhan", sks: 2 },
  },
  "Semester 5": {
    TKS18303: { nama: "Perancangan Bahan Perkerasan", sks: 2 },
    TKS18306: { nama: "Hidrologi Terapan", sks: 2 },
    TKS18307: { nama: "Pengantar Geologi Teknik", sks: 2 },
    TKS18309: { nama: "Teknologi Bahan", sks: 2 },
    TKS18504: { nama: "Rekayasa Irigasi", sks: 3 },
    TKS18505: { nama: "Analisis Struktur IV", sks: 3 },
    TKS18506: { nama: "Desain Pondasi II", sks: 2 },
    UNG18105: { nama: "Pendidikan Agama", sks: 2 },
    TKS18704A: { nama: "Lapangan Terbang", sks: 2 },
    TKS18707A: { nama: "Dasar Teknik Pantai & Lepas Lantai", sks: 2 },
    TKS18508: { nama: "Struktur Beton Bertulang II", sks: 2 },
  },
  "Semester 6": {
    TKS18601: { nama: "Rekayasa Gempa", sks: 2 },
    TKS18607: { nama: "Struktur Baja III", sks: 2 },
    TKS18602: { nama: "Perencanaan dan Pengendalian Proyek", sks: 2 },
    TKS18606: { nama: "Ekonomi Teknik", sks: 2 },
    TKS18605: { nama: "Metodologi Penelitian", sks: 2 },
    TKS18802: { nama: "KKN (Tematik)", sks: 3 },
    TKS18608: { nama: "Struktur Beton Bertulang III", sks: 2 },
  },
  "Semester 7": {
    TKS18701: { nama: "Perkerasan Jalan Raya", sks: 2 },
    TKS18702: { nama: "Perencangan Bangunan Sipil", sks: 2 },
    UNG18106: { nama: "Kewirausahaan Teknik Sipil", sks: 2 },
    TKS18705A: { nama: "Pengendalian Pemanfaatan Sungai", sks: 2 },
    TKS18706A: { nama: "Pengembangan & Manajemen SDA", sks: 2 },
    TKS18801: { nama: "Metode Pelaksanaan Konstruksi (MK)", sks: 2 },
    TKS18803: { nama: "Praktik Kerja", sks: 2 },
  },
  "Semester 8": {
    TKS18804: { nama: "Tugas Akhir", sks: 4 },
  },
};

/**
 * STANDAR SKALA NILAI UNWIKU
 * Digunakan sebagai referensi tunggal untuk logika dan legenda.
 */
const gradeScale = [
  { min: 80, h: "A", b: 4.0, k: "Sangat Baik Sekali" },
  { min: 75, h: "A-", b: 3.75, k: "Sangat Baik" },
  { min: 70, h: "B+", b: 3.5, k: "Baik Sekali" },
  { min: 65, h: "B", b: 3.0, k: "Baik" },
  { min: 60, h: "B-", b: 2.75, k: "Cukup Baik" },
  { min: 55, h: "C+", b: 2.5, k: "Cukup" },
  { min: 50, h: "C", b: 2.0, k: "Sedang" },
  { min: 40, h: "D", b: 1.0, k: "Kurang" },
  { min: 0, h: "E", b: 0.0, k: "Sangat Kurang Sekali" },
];

// --- STATE MANAGEMENT ---
let userScores = JSON.parse(localStorage.getItem("unwiku_v2_scores")) || {};
let mbkmData = JSON.parse(localStorage.getItem("unwiku_mbkm")) || [];
let chartInstance = null;
let remedialOptions = [];

/**
 * Keamanan: Sanitasi input teks
 */
function sanitize(str) {
  if (!str) return "";
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Konversi nilai angka ke Huruf & Bobot (Refactoring)
 */
function konversiNilai(angka) {
  if (angka === "" || angka === null || angka === undefined) return { h: "-", b: 0, k: "" };
  const n = parseFloat(angka);
  const scale = gradeScale.find(s => n >= s.min) || gradeScale[gradeScale.length - 1];
  return { h: scale.h, b: scale.b, k: scale.k };
}

/**
 * Mendapatkan predikat kelulusan berdasarkan IPK
 */
function getPredikat(ipk) {
  if (ipk === 4.0) return "SUMMA CUM LAUDE";
  if (ipk >= 3.79) return "MAGNA CUM LAUDE";
  if (ipk >= 3.51) return "CUM LAUDE";
  if (ipk >= 3.01) return "SANGAT MEMUASKAN";
  if (ipk >= 2.76) return "MEMUASKAN";
  if (ipk >= 2.51) return "BAIK";
  if (ipk >= 2.0) return "CUKUP";
  return "-";
}

/**
 * [FITUR BARU] Render Legenda Nilai yang Rapi
 * Menggantikan teks statis di HTML agar selalu sinkron dengan database.
 */
function renderGradeLegend() {
  const container = document.querySelector("#final-summary > div:last-child");
  if (!container) return;

  // Membuat struktur grid yang rapi
  let legendHtml = `
    <p class="font-black mb-2 text-[7px] uppercase text-slate-400 tracking-widest border-b border-slate-100 pb-1">Keterangan Skala Nilai Akademik:</p>
    <div class="grid grid-cols-3 gap-x-4 gap-y-1 text-[7px] leading-tight">
  `;

  gradeScale.forEach(item => {
    legendHtml += `
      <div class="flex justify-between border-l border-slate-200 pl-1.5">
        <span class="font-bold text-slate-700">${item.h} <span class="text-slate-300 font-normal">(${item.b.toFixed(2)})</span></span>
        <span class="text-slate-400 italic text-right">${item.k}</span>
      </div>
    `;
  });

  legendHtml += `</div>`;
  container.innerHTML = legendHtml;
  container.className = "w-1/2 bg-slate-50/50 p-3 rounded-xl border border-slate-100";
}

/**
 * Render elemen input nilai pada tab Akademik
 */
function renderInputs() {
  const container = document.getElementById("input-grid");
  if (!container) return;
  container.innerHTML = "";

  Object.entries(matkulPerSemester).forEach(([semester, matkuls]) => {
    let html = `
      <div class="bg-white border-2 border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div class="bg-slate-800 px-5 py-2.5">
              <span class="font-black text-white text-[10px] uppercase tracking-[0.2em]">${sanitize(semester)}</span>
          </div>
          <div class="p-4 space-y-3">`;

    Object.entries(matkuls).forEach(([kode, data]) => {
      const mk = data.nama;
      const sks = data.sks;
      const val = userScores[kode] || "";
      const res = konversiNilai(val);
      const mutu = val ? (res.b * sks).toFixed(2) : "0.00";
      const activeClass = val ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-200 text-slate-400";
      const mutuColor = val ? "text-indigo-600 font-black" : "text-slate-300 font-bold";

      html += `
          <div class="flex items-center gap-4 p-2.5 bg-slate-50 rounded-xl border-2 border-transparent hover:border-indigo-100 hover:bg-white transition-all">
              <div class="flex-1 min-w-0">
                  <p class="text-[9px] font-black text-slate-500 tracking-wider mb-0.5">${sanitize(kode)}</p>
                  <p class="text-[11px] font-black text-slate-800 truncate">${sanitize(mk)}</p>
                  <div class="flex items-center gap-3 mt-0.5">
                      <p class="text-[9px] text-slate-400 font-bold uppercase tracking-wider">${sks} SKS</p>
                      <span id="mutu-live-${kode}" class="text-[9px] tracking-wider ${mutuColor}">Mutu: ${mutu}</span>
                  </div>
              </div>
              <div class="flex items-center gap-2">
                  <input type="number" value="${val}" placeholder="0"
                         oninput="updateScore('${kode}', this.value)"
                         class="w-16 border-2 border-slate-200 rounded-xl p-2 text-center text-xs font-black outline-none focus:border-indigo-500">
                  <div id="grade-live-${kode}" class="grade-badge w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm ${activeClass}">${res.h}</div>
              </div>
          </div>`;
    });
    html += `</div></div>`;
    container.innerHTML += html;
  });
  renderMbkmInputs();
}

/**
 * FUNGSI UTAMA KALKULASI & UPDATE UI
 */
function calculateAll() {
  const TARGET_SKS_LULUS = 144;
  let totalSksDitempuh = 0;
  let totalMutuKumulatif = 0;
  let hasAnyValue = false;

  const reportsContainer = document.getElementById("semester-reports");
  if (!reportsContainer) return;
  reportsContainer.innerHTML = "";

  let chartLabels = [];
  let chartData = [];
  remedialOptions = [];
  let remedialSubjects = [];

  // 1. Proses Data Reguler per Semester
  Object.entries(matkulPerSemester).forEach(([semester, matkuls]) => {
    let smtSks = 0;
    let smtMutu = 0;
    let smtRows = "";
    let hasValSmt = false;
    let idx = 1;

    Object.entries(matkuls).forEach(([kode, data]) => {
      const mk = data.nama;
      const sks = data.sks;
      const val = userScores[kode];

      if (val !== undefined && val !== "") {
        const res = konversiNilai(val);
        const m = res.b * sks;
        smtSks += sks;
        smtMutu += m;
        hasValSmt = true;
        hasAnyValue = true;

        if (res.h === "D" || res.h === "E") {
          const item = { mk, kode, grade: res.h, sks, semester };
          remedialSubjects.push(item);
          remedialOptions.push(item);
        }

        smtRows += `
          <tr class="border-b border-slate-200 last:border-0">
              <td class="py-1 px-2 text-center text-slate-500 w-8 border-r border-slate-200">${idx++}</td>
              <td class="py-1 px-2 text-center font-mono text-[9px] text-slate-500 border-r border-slate-200">${sanitize(kode)}</td>
              <td class="py-1 px-2 font-bold text-slate-800 uppercase text-[9px] tracking-tight border-r border-slate-200">${sanitize(mk)}</td>
              <td class="py-1 px-2 text-center font-medium border-r border-slate-200">${sks}</td>
              <td class="py-1 px-2 text-center font-bold text-slate-800 bg-slate-50 border-r border-slate-200">${m.toFixed(2)}</td>
              <td class="py-1 px-2 text-center font-black text-indigo-700 border-r border-slate-200">${res.h}</td>
              <td class="py-1 px-2 text-center text-slate-500 border-r border-slate-200">${res.b.toFixed(2)}</td>
              <td class="py-1 px-2 italic text-slate-400 text-[8px] truncate">${res.k}</td>
          </tr>`;
      }
    });

    if (hasValSmt) {
      const ips = smtMutu / smtSks;
      totalSksDitempuh += smtSks;
      totalMutuKumulatif += smtMutu;
      chartLabels.push(semester.replace("Semester ", "Smt "));
      chartData.push(ips.toFixed(2));

      reportsContainer.innerHTML += `
        <div class="mb-6 break-inside-avoid">
            <div class="flex justify-between items-end border-b-2 border-slate-800 pb-1 mb-1">
                <span class="font-black text-[10px] uppercase text-slate-800 tracking-wider">${sanitize(semester)}</span>
                <div class="text-right">
                    <span class="text-[9px] font-bold text-slate-500 uppercase mr-2">IPS:</span>
                    <span class="text-[10px] font-black text-slate-800">${ips.toFixed(3)}</span>
                </div>
            </div>
            <table class="w-full text-left border-collapse border border-slate-300">
                <thead>
                    <tr class="bg-slate-50 border-b border-slate-300 text-slate-600 text-[8px] font-bold uppercase tracking-wider">
                        <th class="py-1 px-2 w-8 text-center border-r border-slate-300">No</th>
                        <th class="py-1 px-2 w-16 text-center border-r border-slate-300">Kode MK</th>
                        <th class="py-1 px-2 border-r border-slate-300">Nama Mata Kuliah</th>
                        <th class="py-1 px-2 w-8 text-center border-r border-slate-300">SKS</th>
                        <th class="py-1 px-2 w-10 text-center bg-slate-100 border-r border-slate-300">Mutu</th>
                        <th class="py-1 px-2 w-10 text-center border-r border-slate-300">Huruf</th>
                        <th class="py-1 px-2 w-10 text-center border-r border-slate-300">Bobot</th>
                        <th class="py-1 px-2 w-24 text-center">Keterangan</th>
                    </tr>
                </thead>
                <tbody class="text-[9px]">${smtRows}</tbody>
            </table>
        </div>`;
    }
  });

  // 2. Proses Data MBKM / Perbaikan
  let mbkmHtml = "";
  if (mbkmData.length > 0) {
    let mbkmIdx = 1;
    mbkmData.forEach((m) => {
      if (m.mk && m.val && m.sks) {
        const sks = parseFloat(m.sks);
        const res = konversiNilai(m.val);
        const mutu = res.b * sks;
        totalSksDitempuh += sks;
        totalMutuKumulatif += mutu;
        mbkmHtml += `
          <tr class="border-b border-slate-200 last:border-0">
              <td class="py-1 px-2 text-center w-8 border-r border-slate-300">${mbkmIdx++}</td>
              <td class="py-1 px-2 text-center border-r border-slate-300 text-[8px] font-mono">${sanitize(m.code)}</td>
              <td class="py-1 px-2 font-bold uppercase text-[9px] border-r border-slate-300">${sanitize(m.mk)}</td>
              <td class="py-1 px-2 text-center border-r border-slate-300">${sks}</td>
              <td class="py-1 px-2 text-center border-r border-slate-300">${mutu.toFixed(2)}</td>
              <td class="py-1 px-2 text-center font-bold border-r border-slate-300 text-indigo-700">${res.h}</td>
              <td class="py-1 px-2 text-center border-r border-slate-300">${res.b.toFixed(2)}</td>
              <td class="py-1 px-2 text-center italic text-slate-400 text-[8px] truncate">${res.k}</td>
          </tr>`;
      }
    });
  }

  const mbkmSection = document.getElementById("print-mbkm-section");
  if (mbkmSection) {
    document.getElementById("mbkm-print-body").innerHTML = mbkmHtml;
    mbkmHtml ? mbkmSection.classList.remove("hidden") : mbkmSection.classList.add("hidden");
  }

  // --- 3. LOGIKA STATISTIK SKS & PRASYARAT ---
  const sksSisa = TARGET_SKS_LULUS - totalSksDitempuh;
  document.getElementById("sks-tempuh").innerText = totalSksDitempuh;
  document.getElementById("sks-sisa").innerText = sksSisa < 0 ? 0 : sksSisa;

  const setPrasyaratStatus = (id, target) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (totalSksDitempuh >= target) {
      el.innerText = "LAYAK AMBIL";
      el.className = "text-[9px] font-black px-2 py-0.5 rounded bg-green-500 text-white animate-pulse";
    } else {
      el.innerText = `MIN. ${target} SKS`;
      el.className = "text-[9px] font-black px-2 py-0.5 rounded bg-slate-700 text-slate-500";
    }
  };

  setPrasyaratStatus("status-kkn", 80);
  setPrasyaratStatus("status-kp", 110);
  setPrasyaratStatus("status-ta", 120);

  // 4. Update UI Ringkasan (Summary)
  const ipkFinal = totalSksDitempuh > 0 ? totalMutuKumulatif / totalSksDitempuh : 0;
  document.getElementById("display-ipk").innerText = `: ${ipkFinal.toFixed(3)}`;
  document.getElementById("summary-ipk").innerText = ipkFinal.toFixed(3);
  document.getElementById("summary-predikat").innerText = `: ${getPredikat(ipkFinal)}`;
  document.getElementById("total-sks").innerText = totalSksDitempuh;
  document.getElementById("total-mutu").innerText = totalMutuKumulatif.toFixed(2);

  // Remidi UI
  const remedialBox = document.getElementById("remedial-box");
  const remedialListEl = document.getElementById("remedial-list");
  if (remedialBox && remedialListEl) {
    if (remedialSubjects.length > 0) {
      remedialBox.classList.remove("hidden");
      remedialListEl.innerHTML = remedialSubjects.map(item => `
        <li class="flex justify-between items-center border-b border-red-100 pb-1">
          <span class="font-bold truncate w-32">${item.mk}</span>
          <span class="text-red-500 font-black">${item.grade}</span>
        </li>`).join("");
        document.getElementById("total-sks-remidi").innerText = remedialSubjects.reduce((a,b) => a + b.sks, 0);
    } else {
      remedialBox.classList.add("hidden");
    }
  }

  const hasData = hasAnyValue || mbkmData.length > 0;
  document.getElementById("empty-state").classList.toggle("hidden", hasData);
  document.getElementById("final-summary").classList.toggle("hidden", !hasData);
  document.getElementById("signature-area").classList.toggle("hidden", !hasData);

  renderGradeLegend(); // Update legenda setiap kalkulasi
  updateRemedialDropdown();
  updateChart(chartLabels, chartData);
}

// --- FUNGSI INTERAKSI ---
window.updateScore = function (mk, val) {
  let num = parseFloat(val);
  if (num > 100) val = "100";
  if (num < 0) val = "0";

  userScores[mk] = val;
  localStorage.setItem("unwiku_v2_scores", JSON.stringify(userScores));

  const sks = Object.values(matkulPerSemester).reduce((acc, sem) => (sem[mk] ? sem[mk].sks : acc), 0);
  const res = konversiNilai(val);
  const mutu = val ? (res.b * sks).toFixed(2) : "0.00";

  const gradeEl = document.getElementById(`grade-live-${mk}`);
  const mutuEl = document.getElementById(`mutu-live-${mk}`);

  if (gradeEl) {
    gradeEl.innerText = res.h;
    gradeEl.className = `grade-badge w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm transition-all ${val ? "bg-indigo-600 text-white shadow-xl scale-105" : "bg-slate-200 text-slate-400"}`;
  }
  if (mutuEl) {
    mutuEl.innerText = `Mutu: ${mutu}`;
    mutuEl.className = `text-[9px] tracking-wider ${val ? "text-indigo-600 font-black" : "text-slate-300 font-bold"}`;
  }

  calculateAll();
};

window.switchTab = function (tab) {
  const contentA = document.getElementById("content-akademik");
  const contentM = document.getElementById("content-mbkm");
  const tabA = document.getElementById("tab-akademik");
  const tabM = document.getElementById("tab-mbkm");

  if (tab === 'akademik') {
    contentA.classList.remove("hidden");
    contentM.classList.add("hidden");
    tabA.className = "px-6 py-3 font-bold text-sm text-indigo-600 border-b-2 border-indigo-600 transition";
    tabM.className = "px-6 py-3 font-bold text-sm text-slate-400 hover:text-indigo-600 transition";
  } else {
    contentA.classList.add("hidden");
    contentM.classList.remove("hidden");
    tabM.className = "px-6 py-3 font-bold text-sm text-indigo-600 border-b-2 border-indigo-600 transition";
    tabA.className = "px-6 py-3 font-bold text-sm text-slate-400 hover:text-indigo-600 transition";
  }
};

window.addMbkmRow = function (data = {}) {
  const container = document.getElementById("mbkm-container");
  if (!container) return;
  const id = Date.now();
  const html = `
    <div class="flex gap-2 items-center mb-2" id="mbkm-${id}">
        <input type="hidden" class="mbkm-code" value="${sanitize(data.code || '-')}">
        <input type="text" placeholder="Nama Kegiatan" class="flex-1 border p-2 rounded text-xs mbkm-name" value="${sanitize(data.mk || '')}" oninput="saveMbkm()">
        <input type="number" placeholder="SKS" class="w-16 border p-2 rounded text-xs mbkm-sks" value="${data.sks || ''}" oninput="saveMbkm()">
        <input type="number" placeholder="Nilai" class="w-16 border p-2 rounded text-xs mbkm-val" value="${data.val || ''}" oninput="saveMbkm()">
        <button onclick="removeMbkm(${id})" class="text-red-500 hover:text-red-700 transition"><i class="fas fa-trash"></i></button>
    </div>`;
  container.insertAdjacentHTML("beforeend", html);
};

window.removeMbkm = function (id) {
  const el = document.getElementById(`mbkm-${id}`);
  if (el) el.remove();
  saveMbkm();
};

window.saveMbkm = function () {
  const rows = document.querySelectorAll("#mbkm-container > div");
  mbkmData = Array.from(rows).map(row => ({
    code: row.querySelector(".mbkm-code").value,
    mk: row.querySelector(".mbkm-name").value,
    sks: row.querySelector(".mbkm-sks").value,
    val: row.querySelector(".mbkm-val").value,
  }));
  localStorage.setItem("unwiku_mbkm", JSON.stringify(mbkmData));
  calculateAll();
};

window.addSelectedRemedial = function () {
  const val = document.getElementById("remedial-dropdown").value;
  if (!val) return;
  const item = JSON.parse(val);
  addMbkmRow({ code: item.kode, mk: item.mk, sks: item.sks, val: "" });
  saveMbkm();
  Swal.fire({ icon: 'success', title: 'Matkul Ditambahkan', text: 'Silakan isi nilai perbaikan di bawah.', timer: 1500, showConfirmButton: false });
};

function updateRemedialDropdown() {
  const select = document.getElementById("remedial-dropdown");
  if (!select) return;
  select.innerHTML = '<option value="">-- Pilih Matkul Remidi --</option>';
  remedialOptions.forEach(item => {
    const opt = document.createElement("option");
    opt.value = JSON.stringify(item);
    opt.text = `${item.kode} - ${item.mk} (${item.sks} SKS)`;
    select.add(opt);
  });
}

function updateChart(labels, data) {
  const ctx = document.getElementById("ipsChart")?.getContext("2d");
  if (!ctx) return;
  if (chartInstance) chartInstance.destroy();
  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "IPS",
        data: data,
        borderColor: "#4F46E5",
        backgroundColor: "rgba(79, 70, 229, 0.1)",
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointBackgroundColor: "#fff",
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { 
        y: { min: 0, max: 4, ticks: { stepSize: 1 } },
        x: { ticks: { font: { size: 9 } } }
      }
    }
  });
}

function renderMbkmInputs() {
  const container = document.getElementById("mbkm-container");
  if (!container) return;
  container.innerHTML = "";
  mbkmData.forEach(d => addMbkmRow(d));
}

window.resetData = function () {
  Swal.fire({
    title: "Reset Semua Data?",
    text: "Tindakan ini tidak bisa dibatalkan!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#4F46E5",
    confirmButtonText: "Ya, Hapus Semua!"
  }).then(r => {
    if (r.isConfirmed) {
      localStorage.clear();
      location.reload();
    }
  });
};

// --- INITIALIZATION ON LOAD ---
window.onload = () => {
  // Sinkronisasi Profil
  const fields = ["nama", "npm", "ttl", "dosen", "tahun-masuk"];
  fields.forEach(f => {
    const input = document.getElementById(`input-${f}`);
    const display = document.getElementById(`display-${f}`);
    const saved = localStorage.getItem(`unwiku_v2_${f}`);
    
    if (saved && input) {
        input.value = saved;
        if (display) display.innerText = `: ${saved}`;
    }
    
    input?.addEventListener("input", e => {
      const val = e.target.value;
      localStorage.setItem(`unwiku_v2_${f}`, val);
      if (display) display.innerText = `: ${val}`;
      if (f === "nama") document.getElementById("sign-nama").innerText = val.toUpperCase() || "-";
      if (f === "npm") document.getElementById("sign-npm").innerText = val ? `NPM. ${val}` : "NPM. -";
    });
  });

  // Init Tanda Tangan & Tanggal
  document.getElementById("sign-nama").innerText = (document.getElementById("input-nama")?.value || "-").toUpperCase();
  document.getElementById("sign-npm").innerText = document.getElementById("input-npm")?.value ? `NPM. ${document.getElementById("input-npm").value}` : "NPM. -";
  document.getElementById("current-date").innerText = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  // Init Foto
  const savedFoto = localStorage.getItem("unwiku_foto");
  if (savedFoto) document.getElementById("header-foto-display").src = savedFoto;
  document.getElementById("input-foto")?.addEventListener("change", e => {
    const reader = new FileReader();
    reader.onload = evt => {
      localStorage.setItem("unwiku_foto", evt.target.result);
      document.getElementById("header-foto-display").src = evt.target.result;
    };
    reader.readAsDataURL(e.target.files[0]);
  });

  // Init Prestasi
  const inputPrestasi = document.getElementById("input-prestasi");
  if (inputPrestasi) {
    inputPrestasi.value = localStorage.getItem("unwiku_prestasi") || "";
    inputPrestasi.addEventListener("input", e => {
        localStorage.setItem("unwiku_prestasi", e.target.value);
        document.getElementById("print-prestasi-content").innerText = e.target.value;
        document.getElementById("print-prestasi-section").classList.toggle("hidden", !e.target.value);
    });
    document.getElementById("print-prestasi-content").innerText = inputPrestasi.value;
    document.getElementById("print-prestasi-section").classList.toggle("hidden", !inputPrestasi.value);
  }

  renderInputs();
  calculateAll();
  renderGradeLegend(); // Inisialisasi legenda pertama kali
};
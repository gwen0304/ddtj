// DATA EVALUASI KOMPETENSI (10 SOAL FORMATIF LENGKAP)
const bankSoal = [
    { q: "Berapa jumlah total warna kabel yang terdapat di dalam pembungkus isolator kabel UTP?", a: ["4 warna", "6 warna", "8 warna", "10 warna"], c: 2 },
    { q: "Jenis media transmisi jaringan kabel apa yang menggunakan prinsip kilatan cahaya untuk menghantarkan data?", a: ["Kabel UTP", "Kabel Coaxial", "Kabel STP", "Kabel Fiber Optik"], c: 3 },
    { q: "Berdasarkan batasan atenuasi sinyal elektrik, berapakah panjang maksimal rentang bentangan kabel UTP?", a: ["50 meter", "100 meter", "150 meter", "200 meter"], c: 1 },
    { q: "Tipe konektor standar apakah yang dipasangkan pada ujung kabel jaringan UTP?", a: ["Konektor RJ-11", "Konektor RJ-45", "Konektor BNC", "Konektor SC-Fiber"], c: 1 },
    { q: "Mengapa kabel Fiber Optik dinilai sangat andal dan cocok untuk kebutuhan jaringan area luar atau jarak jauh?", a: ["Harganya paling murah", "Pemasangannya tidak butuh keahlian", "Tahan interferensi elektromagnetik dan sanggup menjangkau jarak puluhan Km", "Kabelnya terbuat dari besi elastis"], c: 2 },
    { q: "Kepanjangan dari istilah teknis kabel jaringan LAN UTP yang benar adalah...", a: ["Unified Twisted Pair", "Universal Transmission Port", "Unshielded Twisted Pair", "Unshielded Tactical Pipe"], c: 2 },
    { q: "Bagian silika kaca paling murni yang menjadi inti terdalam jalur rambatan pulsa cahaya pada Fiber Optik dinamakan...", a: ["Core", "Cladding", "Coating", "Buffer Tube"], c: 0 },
    { q: "Salah satu keunggulan mutlak media serat optik dibandingkan dengan kabel tembaga lokal seperti UTP adalah...", a: ["Dapat ditekuk patah secara bebas", "Kebal terhadap induksi atau gangguan medan elektromagnetik sekelilingnya", "Pemasangan konektor tanpa alat crimping", "Kompatibel langsung dengan printer paralel lama"], c: 1 },
    { q: "Apa fungsi utama dari struktur pemilinan berpasangan (twisted) dari tembaga internal pada kabel UTP?", a: ["Memperkuat fisik kabel agar tidak mudah putus", "Mengurangi efek buruk induksi crosstalk dan gangguan kebisingan sinyal antarkabel", "Menjadi elemen estetika keindahan warna", "Menunrukan hambatan temperatur listrik"], c: 1 },
    { q: "Jika Anda ditugaskan membangun jaringan LAN lokal di dalam satu ruangan laboratorium sekolah, pilihan media paling efektif adalah...", a: ["Fiber Optik Submarine", "Kabel UTP", "Kabel Udara Telepon", "Kabel Coaxial Tebal"], c: 1 }
];

let indexHalaman = 0;
const limitHalaman = 10;
let indexQuiz = 0;
let akumulasiSkor = 0;

const cards = document.querySelectorAll('.page-card');
const links = document.querySelectorAll('.nav-link');
const fillBar = document.getElementById('bar-progress');
const textBar = document.getElementById('txt-progress');

function displayStage(idx) {
    cancelVocal();
    cards[indexHalaman].classList.remove('active');
    links[indexHalaman].classList.remove('active');
    
    indexHalaman = idx;
    
    cards[indexHalaman].classList.add('active');
    links[indexHalaman].classList.add('active');
    
    const hitungPersen = Math.round((indexHalaman / (limitHalaman - 1)) * 100);
    fillBar.style.width = hitungPersen + '%';
    textBar.textContent = hitungPersen + '%';

    document.getElementById('foot-btn-prev').disabled = (indexHalaman === 0);
    document.getElementById('foot-btn-next').disabled = (indexHalaman === limitHalaman - 1);
    
    localStorage.setItem('ddtj_progress_idx', indexHalaman);
}

function shiftPage(step) {
    let target = indexHalaman + step;
    if(target >= 0 && target < limitHalaman) displayStage(target);
}

document.getElementById('foot-btn-prev').addEventListener('click', () => shiftPage(-1));
document.getElementById('foot-btn-next').addEventListener('click', () => shiftPage(1));
links.forEach(node => {
    node.addEventListener('click', () => {
        displayStage(parseInt(node.getAttribute('data-id')));
    });
});

function triggerVocal() {
    cancelVocal();
    const rawContent = cards[indexHalaman].innerText;
    const engine = new SpeechSynthesisUtterance(rawContent);
    engine.lang = 'id-ID';
    window.speechSynthesis.speak(engine);
}

function cancelVocal() {
    if(window.speechSynthesis) window.speechSynthesis.cancel();
}

document.getElementById('btn-tts-play').addEventListener('click', triggerVocal);
document.getElementById('btn-tts-stop').addEventListener('click', cancelVocal);

document.getElementById('btn-bookmark-add').addEventListener('click', () => {
    let bookmarks = JSON.parse(localStorage.getItem('ddtj_bookmarks')) || [];
    if(!bookmarks.includes(indexHalaman)) {
        bookmarks.push(indexHalaman);
        localStorage.setItem('ddtj_bookmarks', JSON.stringify(bookmarks));
        refreshBookmarkPanel();
    }
});

function refreshBookmarkPanel() {
    let bookmarks = JSON.parse(localStorage.getItem('ddtj_bookmarks')) || [];
    const listArea = document.getElementById('list-bookmarks');
    if(bookmarks.length === 0) {
        listArea.innerHTML = '<li style="color: var(--text-muted); font-style: italic;">Belum ada penanda halaman.</li>';
        return;
    }
    listArea.innerHTML = '';
    bookmarks.forEach(pIdx => {
        const li = document.createElement('li');
        li.style.cursor = 'pointer';
        li.innerHTML = `<i class="fa-solid fa-thumbtack"></i> Halaman ${pIdx + 1}`;
        li.onclick = () => displayStage(pIdx);
        listArea.appendChild(li);
    });
}

// LOGIKA MINI-GAMES INTERAKTIF DI SETIAP KEGIATAN
let alurGame1 = [];
function playGame1(komponen) {
    alurGame1.push(komponen);
    document.getElementById('g1-status').textContent = `Alur saat ini: ${alurGame1.join(' ➔ ')}`;
    
    if(alurGame1.length === 4) {
        if(alurGame1[0] === 'Internet' && alurGame1[1] === 'Router' && alurGame1[2] === 'Switch' && alurGame1[3] === 'Komputer') {
            document.getElementById('g1-status').innerHTML = "✅ Benar! Koneksi Internet terdistribusi sempurna ke PC Lab.";
        } else {
            document.getElementById('g1-status').innerHTML = "❌ Salah! Alur topologi terputus. Klik Lanjut untuk reset.";
            alurGame1 = [];
        }
    }
}

let warnaGame2 = 0;
function playGame2(warna, element) {
    const listBenar = ['Jingga', 'Hijau', 'Biru', 'Cokelat'];
    if(listBenar.includes(warna)) {
        element.style.borderColor = 'var(--success)';
        warnaGame2++;
        document.getElementById('g2-status').textContent = `Ditemukan: ${warnaGame2} dari 4 warna standar.`;
        if(warnaGame2 === 4) {
            document.getElementById('g2-status').innerHTML = "✅ Selamat! Kamu berhasil mengenali seluruh warna inti UTP.";
        }
    } else {
        element.style.borderColor = 'var(--danger)';
        alert("Warna tersebut bukan bagian dari standar inti kabel UTP!");
    }
}

function playGame3(pilihan) {
    if(pilihan === 'Cahaya') {
        document.getElementById('g3-status').innerHTML = "✅ Sukses! Sinyal laser aktif, data melesat secepat 300.000 Km/s!";
    } else {
        document.getElementById('g3-status').innerHTML = "❌ Gagal! Media kaca tidak bisa menghantarkan opsi tersebut.";
    }
}

function playGame4(pilihan) {
    if(pilihan === 'FO') {
        document.getElementById('g4-status').innerHTML = "✅ Solusi Tepat! Fiber Optik sanggup menjangkau jarak jauh tanpa drop.";
    } else {
        document.getElementById('g4-status').innerHTML = "❌ Rentan! Jarak 5 Km melebihi batas kekuatan kabel UTP (100m).";
    }
}

// QUIZ SYSTEM MASTER
function initiateQuizMaster() {
    document.getElementById('quiz-prime').classList.add('hidden');
    document.getElementById('quiz-scoreboard').classList.add('hidden');
    document.getElementById('quiz-playground').classList.remove('hidden');
    indexQuiz = 0;
    akumulasiSkor = 0;
    renderQuizQuestion();
}

function renderQuizQuestion() {
    document.getElementById('quiz-lbl-progress').textContent = `Soal ${indexQuiz + 1} dari ${bankSoal.length}`;
    document.getElementById('quiz-lbl-score').textContent = `Skor: ${akumulasiSkor}`;
    
    const targetData = bankSoal[indexQuiz];
    document.getElementById('quiz-txt-question').textContent = targetData.q;
    
    const wrapper = document.getElementById('quiz-box-options');
    wrapper.innerHTML = '';
    
    targetData.a.forEach((optionText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = `${String.fromCharCode(65 + idx)}. ${optionText}`;
        btn.onclick = () => evaluateAnswer(idx, btn);
        wrapper.appendChild(btn);
    });
}

function evaluateAnswer(selectedIdx, clickedElement) {
    const correctAnswer = bankSoal[indexQuiz].c;
    const allButtons = document.querySelectorAll('.option-btn');
    
    allButtons.forEach(b => b.removeAttribute('onclick'));

    if(selectedIdx === correctAnswer) {
        clickedElement.classList.add('correct');
        akumulasiSkor += 10;
    } else {
        clickedElement.classList.add('wrong');
        allButtons[correctAnswer].classList.add('correct');
    }

    setTimeout(() => {
        indexQuiz++;
        if(indexQuiz < bankSoal.length) {
            renderQuizQuestion();
        } else {
            terminateQuiz();
        }
    }, 1200);
}

function terminateQuiz() {
    document.getElementById('quiz-playground').classList.add('hidden');
    const scorePanel = document.getElementById('quiz-scoreboard');
    scorePanel.classList.remove('hidden');
    
    document.getElementById('quiz-num-score').textContent = akumulasiSkor;
    const catLabel = document.getElementById('quiz-lbl-cat');
    const feedbackText = document.getElementById('quiz-txt-feedback');

    if(akumulasiSkor >= 85) {
        catLabel.textContent = "Sangat Baik";
        catLabel.style.color = "var(--success)";
        feedbackText.textContent = "Luar biasa! Penguasaan materi instalasi media transmisi kabel Anda sangat matang.";
    } else if(akumulasiSkor >= 70) {
        catLabel.textContent = "Baik";
        catLabel.style.color = "var(--primary)";
        feedbackText.textContent = "Bagus! Anda memahami esensi perbedaan karakteristik media transmisi kabel tembaga dan serat optik.";
    } else if(akumulasiSkor >= 55) {
        catLabel.textContent = "Cukup";
        catLabel.style.color = "var(--accent)";
        feedbackText.textContent = "Cukup memuaskan, silakan luangkan waktu sejenak untuk meninjau kembali bagian kode warna UTP.";
    } else {
        catLabel.textContent = "Perlu Belajar Lagi";
        catLabel.style.color = "var(--danger)";
        feedbackText.textContent = "Jangan patah semangat. Gunakan asisten audio untuk mengulang pembelajaran interaktif dari awal.";
    }
}

window.onload = () => {
    const cacheProgress = localStorage.getItem('ddtj_progress_idx');
    if(cacheProgress) indexHalaman = parseInt(cacheProgress);
    displayStage(indexHalaman);
    refreshBookmarkPanel();
};
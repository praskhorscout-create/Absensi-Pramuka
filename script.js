// JavaScript
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const role = document.getElementById('role').value;
    document.getElementById('login-page').classList.add('hidden');
    if (role === 'siswa') {
        document.getElementById('siswa-dashboard').classList.remove('hidden');
    } else if (role === 'guru') {
        document.getElementById('guru-dashboard').classList.remove('hidden');
    } else if (role === 'admin') {
        document.getElementById('admin-dashboard').classList.remove('hidden');
    }
});

// Fungsi Absen Siswa
document.getElementById('absen-masuk').addEventListener('click', function() {
    document.getElementById('status').textContent = 'Masuk';
    alert('Absen masuk berhasil!');
});
document.getElementById('absen-pulang').addEventListener('click', function() {
    document.getElementById('status').textContent = 'Pulang';
    alert('Absen pulang berhasil!');
});

// Kalender Sederhana
function generateCalendar() {
    const calendar = document.getElementById('calendar');
    for (let i = 1; i <= 31; i++) {
        const day = document.createElement('div');
        day.textContent = i;
        if (i === new Date().getDate()) day.classList.add('today');
        calendar.appendChild(day);
    }
}
generateCalendar();

// Fungsi Guru
function setStatus(id, status) {
    document.getElementById('status-' + id).textContent = status;
}
function printRekap() {
    window.print();
}

// Fungsi Admin
function exportPDF() {
    alert('Ekspor PDF (simulasi)');
}
function exportExcel() {
    alert('Ekspor Excel (simulasi)');
}

// Modal
function showSettings() {
    document.getElementById('settings-modal').style.display = 'block';
}
function showHelp() {
    document.getElementById('help-modal').style.display = 'block';
}
function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}
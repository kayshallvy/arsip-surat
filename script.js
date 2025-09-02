// Sistem Pengarsipan Surat - JavaScript

// Data storage menggunakan localStorage
let suratMasuk = JSON.parse(localStorage.getItem('suratMasuk')) || [];
let suratKeluar = JSON.parse(localStorage.getItem('suratKeluar')) || [];

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    loadDashboard();
    showDashboard();
    
    // Close sidebar when clicking on nav links in mobile
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    });
});

// Mobile sidebar functions
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (sidebar.classList.contains('show')) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

function openSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.add('show');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.remove('show');
    overlay.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Fungsi navigasi
function showDashboard() {
    hideAllContent();
    document.getElementById('dashboard-content').style.display = 'block';
    document.getElementById('page-title').textContent = 'Dashboard';
    setActiveNav('dashboard');
    loadDashboard();
}

function showSuratMasuk() {
    hideAllContent();
    document.getElementById('surat-masuk-content').style.display = 'block';
    document.getElementById('page-title').textContent = 'Surat Masuk';
    setActiveNav('surat-masuk');
    loadSuratMasuk();
}

function showSuratKeluar() {
    hideAllContent();
    document.getElementById('surat-keluar-content').style.display = 'block';
    document.getElementById('page-title').textContent = 'Surat Keluar';
    setActiveNav('surat-keluar');
    loadSuratKeluar();
}

function showPencarian() {
    hideAllContent();
    document.getElementById('pencarian-content').style.display = 'block';
    document.getElementById('page-title').textContent = 'Pencarian Surat';
    setActiveNav('pencarian');
}

function showLaporan() {
    hideAllContent();
    document.getElementById('laporan-content').style.display = 'block';
    document.getElementById('page-title').textContent = 'Laporan';
    setActiveNav('laporan');
    loadLaporan();
}

function hideAllContent() {
    const contents = [
        'dashboard-content',
        'surat-masuk-content',
        'surat-keluar-content',
        'pencarian-content',
        'laporan-content'
    ];
    
    contents.forEach(content => {
        document.getElementById(content).style.display = 'none';
    });
}

function setActiveNav(activePage) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    const activeLink = document.querySelector(`[onclick*="${activePage}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Dashboard functions
function loadDashboard() {
    updateDashboardStats();
    loadRecentSuratMasuk();
    loadRecentSuratKeluar();
}

function updateDashboardStats() {
    const today = new Date().toISOString().split('T')[0];
    
    document.getElementById('surat-masuk-count').textContent = suratMasuk.length;
    document.getElementById('surat-keluar-count').textContent = suratKeluar.length;
    document.getElementById('total-surat-count').textContent = suratMasuk.length + suratKeluar.length;
    
    const suratHariIni = [...suratMasuk, ...suratKeluar].filter(surat => 
        surat.tanggalSurat === today
    ).length;
    document.getElementById('surat-hari-ini-count').textContent = suratHariIni;
}

function loadRecentSuratMasuk() {
    const recentContainer = document.getElementById('surat-masuk-recent');
    const recentSurat = suratMasuk.slice(0, 5);
    
    if (recentSurat.length === 0) {
        recentContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h4>Belum ada surat masuk</h4>
                <p>Surat masuk akan ditampilkan di sini</p>
            </div>
        `;
        return;
    }
    
    recentContainer.innerHTML = recentSurat.map(surat => `
        <div class="recent-surat-item">
            <div class="recent-surat-title">${surat.nomorSurat}</div>
            <div class="recent-surat-meta">
                <strong>${surat.pengirim}</strong> • ${formatDate(surat.tanggalSurat)}
            </div>
            <div class="recent-surat-meta">${surat.perihal}</div>
        </div>
    `).join('');
}

function loadRecentSuratKeluar() {
    const recentContainer = document.getElementById('surat-keluar-recent');
    const recentSurat = suratKeluar.slice(0, 5);
    
    if (recentSurat.length === 0) {
        recentContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-paper-plane"></i>
                <h4>Belum ada surat keluar</h4>
                <p>Surat keluar akan ditampilkan di sini</p>
            </div>
        `;
        return;
    }
    
    recentContainer.innerHTML = recentSurat.map(surat => `
        <div class="recent-surat-item">
            <div class="recent-surat-title">${surat.nomorSurat}</div>
            <div class="recent-surat-meta">
                <strong>${surat.tujuan}</strong> • ${formatDate(surat.tanggalSurat)}
            </div>
            <div class="recent-surat-meta">${surat.perihal}</div>
        </div>
    `).join('');
}

// Surat Masuk functions
function loadSuratMasuk() {
    const tableBody = document.getElementById('surat-masuk-table');
    
    if (suratMasuk.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">
                    <div class="empty-state">
                        <i class="fas fa-inbox"></i>
                        <h4>Belum ada surat masuk</h4>
                        <p>Klik tombol "Tambah Surat Masuk" untuk menambahkan surat</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = suratMasuk.map((surat, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${surat.nomorSurat}</td>
            <td>${formatDate(surat.tanggalSurat)}</td>
            <td>${surat.pengirim}</td>
            <td>${surat.perihal}</td>
            <td>${surat.file ? `<button class="btn btn-sm btn-outline-primary" onclick="downloadFile('${surat.file.name}', '${surat.file.data}')"><i class="fas fa-download"></i> ${surat.file.name}</button>` : '<span class="text-muted">-</span>'}</td>
            <td><span class="badge badge-success">Tersimpan</span></td>
            <td>
                <button class="btn btn-sm btn-info me-1" onclick="viewDetailSurat('masuk', ${index})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-warning me-1" onclick="editSuratMasuk(${index})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteSuratMasuk(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function showTambahSuratMasuk() {
    document.getElementById('formSuratMasuk').reset();
    
    // Clear any existing file info
    const fileInput = document.getElementById('fileSuratMasuk');
    const existingFileInfo = fileInput.parentNode.querySelector('.alert');
    if (existingFileInfo) {
        existingFileInfo.remove();
    }
    
    const modal = new bootstrap.Modal(document.getElementById('modalTambahSuratMasuk'));
    modal.show();
}

function tambahSuratMasuk() {
    const nomorSurat = document.getElementById('nomorSuratMasuk').value;
    const tanggalSurat = document.getElementById('tanggalSuratMasuk').value;
    const pengirim = document.getElementById('pengirimSuratMasuk').value;
    const perihal = document.getElementById('perihalSuratMasuk').value;
    const keterangan = document.getElementById('keteranganSuratMasuk').value;
    const fileInput = document.getElementById('fileSuratMasuk');
    
    if (!nomorSurat || !tanggalSurat || !pengirim || !perihal) {
        showAlert('Mohon lengkapi semua field yang wajib diisi', 'warning');
        return;
    }
    
    // Handle file upload
    let fileData = null;
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        
        // Validasi ukuran file (5MB)
        if (file.size > 5 * 1024 * 1024) {
            showAlert('Ukuran file terlalu besar. Maksimal 5MB', 'warning');
            return;
        }
        
        // Validasi tipe file
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            showAlert('Tipe file tidak didukung. Gunakan PDF, DOC, DOCX, JPG, JPEG, atau PNG', 'warning');
            return;
        }
        
        fileData = {
            name: file.name,
            type: file.type,
            size: file.size,
            data: null
        };
        
        // Convert file to base64
        const reader = new FileReader();
        reader.onload = function(e) {
            fileData.data = e.target.result;
            
            const suratBaru = {
                id: Date.now(),
                nomorSurat,
                tanggalSurat,
                pengirim,
                perihal,
                keterangan,
                file: fileData,
                tanggalInput: new Date().toISOString()
            };
            
            suratMasuk.unshift(suratBaru);
            saveData();
            
            const modal = bootstrap.Modal.getInstance(document.getElementById('modalTambahSuratMasuk'));
            modal.hide();
            
            showAlert('Surat masuk berhasil ditambahkan', 'success');
            loadSuratMasuk();
            updateDashboardStats();
        };
        reader.readAsDataURL(file);
        return;
    }
    
    // Jika tidak ada file
    const suratBaru = {
        id: Date.now(),
        nomorSurat,
        tanggalSurat,
        pengirim,
        perihal,
        keterangan,
        file: null,
        tanggalInput: new Date().toISOString()
    };
    
    suratMasuk.unshift(suratBaru);
    saveData();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalTambahSuratMasuk'));
    modal.hide();
    
    showAlert('Surat masuk berhasil ditambahkan', 'success');
    loadSuratMasuk();
    updateDashboardStats();
}

function editSuratMasuk(index) {
    const surat = suratMasuk[index];
    
    document.getElementById('nomorSuratMasuk').value = surat.nomorSurat;
    document.getElementById('tanggalSuratMasuk').value = surat.tanggalSurat;
    document.getElementById('pengirimSuratMasuk').value = surat.pengirim;
    document.getElementById('perihalSuratMasuk').value = surat.perihal;
    document.getElementById('keteranganSuratMasuk').value = surat.keterangan || '';
    
    // Show current file info if exists
    const fileInput = document.getElementById('fileSuratMasuk');
    if (surat.file) {
        const fileInfo = document.createElement('div');
        fileInfo.className = 'alert alert-info mt-2';
        fileInfo.innerHTML = `
            <i class="fas fa-file"></i> File saat ini: ${surat.file.name}
            <button type="button" class="btn btn-sm btn-outline-primary ms-2" onclick="downloadFile('${surat.file.name}', '${surat.file.data}')">
                <i class="fas fa-download"></i> Download
            </button>
        `;
        fileInput.parentNode.appendChild(fileInfo);
    }
    
    const modal = new bootstrap.Modal(document.getElementById('modalTambahSuratMasuk'));
    modal.show();
    
    // Override save function untuk edit
    const saveButton = document.querySelector('#modalTambahSuratMasuk .btn-primary');
    saveButton.onclick = () => updateSuratMasuk(index);
}

function updateSuratMasuk(index) {
    const nomorSurat = document.getElementById('nomorSuratMasuk').value;
    const tanggalSurat = document.getElementById('tanggalSuratMasuk').value;
    const pengirim = document.getElementById('pengirimSuratMasuk').value;
    const perihal = document.getElementById('perihalSuratMasuk').value;
    const keterangan = document.getElementById('keteranganSuratMasuk').value;
    const fileInput = document.getElementById('fileSuratMasuk');
    
    if (!nomorSurat || !tanggalSurat || !pengirim || !perihal) {
        showAlert('Mohon lengkapi semua field yang wajib diisi', 'warning');
        return;
    }
    
    // Handle file upload for update
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        
        // Validasi ukuran file (5MB)
        if (file.size > 5 * 1024 * 1024) {
            showAlert('Ukuran file terlalu besar. Maksimal 5MB', 'warning');
            return;
        }
        
        // Validasi tipe file
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            showAlert('Tipe file tidak didukung. Gunakan PDF, DOC, DOCX, JPG, JPEG, atau PNG', 'warning');
            return;
        }
        
        const fileData = {
            name: file.name,
            type: file.type,
            size: file.size,
            data: null
        };
        
        // Convert file to base64
        const reader = new FileReader();
        reader.onload = function(e) {
            fileData.data = e.target.result;
            
            suratMasuk[index] = {
                ...suratMasuk[index],
                nomorSurat,
                tanggalSurat,
                pengirim,
                perihal,
                keterangan,
                file: fileData
            };
            
            saveData();
            
            const modal = bootstrap.Modal.getInstance(document.getElementById('modalTambahSuratMasuk'));
            modal.hide();
            
            showAlert('Surat masuk berhasil diperbarui', 'success');
            loadSuratMasuk();
            
            // Reset save button
            const saveButton = document.querySelector('#modalTambahSuratMasuk .btn-primary');
            saveButton.onclick = tambahSuratMasuk;
        };
        reader.readAsDataURL(file);
        return;
    }
    
    // Jika tidak ada file baru, gunakan file yang sudah ada
    suratMasuk[index] = {
        ...suratMasuk[index],
        nomorSurat,
        tanggalSurat,
        pengirim,
        perihal,
        keterangan
    };
    
    saveData();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalTambahSuratMasuk'));
    modal.hide();
    
    showAlert('Surat masuk berhasil diperbarui', 'success');
    loadSuratMasuk();
    
    // Reset save button
    const saveButton = document.querySelector('#modalTambahSuratMasuk .btn-primary');
    saveButton.onclick = tambahSuratMasuk;
}

function deleteSuratMasuk(index) {
    if (confirm('Apakah Anda yakin ingin menghapus surat ini?')) {
        suratMasuk.splice(index, 1);
        saveData();
        showAlert('Surat masuk berhasil dihapus', 'success');
        loadSuratMasuk();
        updateDashboardStats();
    }
}

// Surat Keluar functions
function loadSuratKeluar() {
    const tableBody = document.getElementById('surat-keluar-table');
    
    if (suratKeluar.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">
                    <div class="empty-state">
                        <i class="fas fa-paper-plane"></i>
                        <h4>Belum ada surat keluar</h4>
                        <p>Klik tombol "Tambah Surat Keluar" untuk menambahkan surat</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = suratKeluar.map((surat, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${surat.nomorSurat}</td>
            <td>${formatDate(surat.tanggalSurat)}</td>
            <td>${surat.tujuan}</td>
            <td>${surat.perihal}</td>
            <td>${surat.file ? `<button class="btn btn-sm btn-outline-primary" onclick="downloadFile('${surat.file.name}', '${surat.file.data}')"><i class="fas fa-download"></i> ${surat.file.name}</button>` : '<span class="text-muted">-</span>'}</td>
            <td><span class="badge badge-success">Tersimpan</span></td>
            <td>
                <button class="btn btn-sm btn-info me-1" onclick="viewDetailSurat('keluar', ${index})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-warning me-1" onclick="editSuratKeluar(${index})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteSuratKeluar(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function showTambahSuratKeluar() {
    document.getElementById('formSuratKeluar').reset();
    
    // Clear any existing file info
    const fileInput = document.getElementById('fileSuratKeluar');
    const existingFileInfo = fileInput.parentNode.querySelector('.alert');
    if (existingFileInfo) {
        existingFileInfo.remove();
    }
    
    const modal = new bootstrap.Modal(document.getElementById('modalTambahSuratKeluar'));
    modal.show();
}

function tambahSuratKeluar() {
    const nomorSurat = document.getElementById('nomorSuratKeluar').value;
    const tanggalSurat = document.getElementById('tanggalSuratKeluar').value;
    const tujuan = document.getElementById('tujuanSuratKeluar').value;
    const perihal = document.getElementById('perihalSuratKeluar').value;
    const keterangan = document.getElementById('keteranganSuratKeluar').value;
    const fileInput = document.getElementById('fileSuratKeluar');
    
    if (!nomorSurat || !tanggalSurat || !tujuan || !perihal) {
        showAlert('Mohon lengkapi semua field yang wajib diisi', 'warning');
        return;
    }
    
    // Handle file upload
    let fileData = null;
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        
        // Validasi ukuran file (5MB)
        if (file.size > 5 * 1024 * 1024) {
            showAlert('Ukuran file terlalu besar. Maksimal 5MB', 'warning');
            return;
        }
        
        // Validasi tipe file
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            showAlert('Tipe file tidak didukung. Gunakan PDF, DOC, DOCX, JPG, JPEG, atau PNG', 'warning');
            return;
        }
        
        fileData = {
            name: file.name,
            type: file.type,
            size: file.size,
            data: null
        };
        
        // Convert file to base64
        const reader = new FileReader();
        reader.onload = function(e) {
            fileData.data = e.target.result;
            
            const suratBaru = {
                id: Date.now(),
                nomorSurat,
                tanggalSurat,
                tujuan,
                perihal,
                keterangan,
                file: fileData,
                tanggalInput: new Date().toISOString()
            };
            
            suratKeluar.unshift(suratBaru);
            saveData();
            
            const modal = bootstrap.Modal.getInstance(document.getElementById('modalTambahSuratKeluar'));
            modal.hide();
            
            showAlert('Surat keluar berhasil ditambahkan', 'success');
            loadSuratKeluar();
            updateDashboardStats();
        };
        reader.readAsDataURL(file);
        return;
    }
    
    // Jika tidak ada file
    const suratBaru = {
        id: Date.now(),
        nomorSurat,
        tanggalSurat,
        tujuan,
        perihal,
        keterangan,
        file: null,
        tanggalInput: new Date().toISOString()
    };
    
    suratKeluar.unshift(suratBaru);
    saveData();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalTambahSuratKeluar'));
    modal.hide();
    
    showAlert('Surat keluar berhasil ditambahkan', 'success');
    loadSuratKeluar();
    updateDashboardStats();
}

function editSuratKeluar(index) {
    const surat = suratKeluar[index];
    
    document.getElementById('nomorSuratKeluar').value = surat.nomorSurat;
    document.getElementById('tanggalSuratKeluar').value = surat.tanggalSurat;
    document.getElementById('tujuanSuratKeluar').value = surat.tujuan;
    document.getElementById('perihalSuratKeluar').value = surat.perihal;
    document.getElementById('keteranganSuratKeluar').value = surat.keterangan || '';
    
    // Show current file info if exists
    const fileInput = document.getElementById('fileSuratKeluar');
    if (surat.file) {
        const fileInfo = document.createElement('div');
        fileInfo.className = 'alert alert-info mt-2';
        fileInfo.innerHTML = `
            <i class="fas fa-file"></i> File saat ini: ${surat.file.name}
            <button type="button" class="btn btn-sm btn-outline-primary ms-2" onclick="downloadFile('${surat.file.name}', '${surat.file.data}')">
                <i class="fas fa-download"></i> Download
            </button>
        `;
        fileInput.parentNode.appendChild(fileInfo);
    }
    
    const modal = new bootstrap.Modal(document.getElementById('modalTambahSuratKeluar'));
    modal.show();
    
    // Override save function untuk edit
    const saveButton = document.querySelector('#modalTambahSuratKeluar .btn-primary');
    saveButton.onclick = () => updateSuratKeluar(index);
}

function updateSuratKeluar(index) {
    const nomorSurat = document.getElementById('nomorSuratKeluar').value;
    const tanggalSurat = document.getElementById('tanggalSuratKeluar').value;
    const tujuan = document.getElementById('tujuanSuratKeluar').value;
    const perihal = document.getElementById('perihalSuratKeluar').value;
    const keterangan = document.getElementById('keteranganSuratKeluar').value;
    const fileInput = document.getElementById('fileSuratKeluar');
    
    if (!nomorSurat || !tanggalSurat || !tujuan || !perihal) {
        showAlert('Mohon lengkapi semua field yang wajib diisi', 'warning');
        return;
    }
    
    // Handle file upload for update
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        
        // Validasi ukuran file (5MB)
        if (file.size > 5 * 1024 * 1024) {
            showAlert('Ukuran file terlalu besar. Maksimal 5MB', 'warning');
            return;
        }
        
        // Validasi tipe file
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            showAlert('Tipe file tidak didukung. Gunakan PDF, DOC, DOCX, JPG, JPEG, atau PNG', 'warning');
            return;
        }
        
        const fileData = {
            name: file.name,
            type: file.type,
            size: file.size,
            data: null
        };
        
        // Convert file to base64
        const reader = new FileReader();
        reader.onload = function(e) {
            fileData.data = e.target.result;
            
            suratKeluar[index] = {
                ...suratKeluar[index],
                nomorSurat,
                tanggalSurat,
                tujuan,
                perihal,
                keterangan,
                file: fileData
            };
            
            saveData();
            
            const modal = bootstrap.Modal.getInstance(document.getElementById('modalTambahSuratKeluar'));
            modal.hide();
            
            showAlert('Surat keluar berhasil diperbarui', 'success');
            loadSuratKeluar();
            
            // Reset save button
            const saveButton = document.querySelector('#modalTambahSuratKeluar .btn-primary');
            saveButton.onclick = tambahSuratKeluar;
        };
        reader.readAsDataURL(file);
        return;
    }
    
    // Jika tidak ada file baru, gunakan file yang sudah ada
    suratKeluar[index] = {
        ...suratKeluar[index],
        nomorSurat,
        tanggalSurat,
        tujuan,
        perihal,
        keterangan
    };
    
    saveData();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalTambahSuratKeluar'));
    modal.hide();
    
    showAlert('Surat keluar berhasil diperbarui', 'success');
    loadSuratKeluar();
    
    // Reset save button
    const saveButton = document.querySelector('#modalTambahSuratKeluar .btn-primary');
    saveButton.onclick = tambahSuratKeluar;
}

function deleteSuratKeluar(index) {
    if (confirm('Apakah Anda yakin ingin menghapus surat ini?')) {
        suratKeluar.splice(index, 1);
        saveData();
        showAlert('Surat keluar berhasil dihapus', 'success');
        loadSuratKeluar();
        updateDashboardStats();
    }
}

// Detail surat function
function viewDetailSurat(type, index) {
    const surat = type === 'masuk' ? suratMasuk[index] : suratKeluar[index];
    const title = type === 'masuk' ? 'Surat Masuk' : 'Surat Keluar';
    const field = type === 'masuk' ? 'Pengirim' : 'Tujuan';
    const value = type === 'masuk' ? surat.pengirim : surat.tujuan;
    
    let fileSection = '';
    if (surat.file) {
        fileSection = `
            <div class="col-md-12">
                <h6>File Surat</h6>
                <div class="d-flex align-items-center">
                    <i class="fas fa-file me-2"></i>
                    <span class="me-3">${surat.file.name}</span>
                    <button class="btn btn-sm btn-primary" onclick="downloadFile('${surat.file.name}', '${surat.file.data}')">
                        <i class="fas fa-download"></i> Download
                    </button>
                </div>
            </div>
        `;
    }
    
    document.getElementById('detailSuratContent').innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <h6>Nomor Surat</h6>
                <p class="mb-3">${surat.nomorSurat}</p>
                
                <h6>Tanggal Surat</h6>
                <p class="mb-3">${formatDate(surat.tanggalSurat)}</p>
                
                <h6>${field}</h6>
                <p class="mb-3">${value}</p>
            </div>
            <div class="col-md-6">
                <h6>Perihal</h6>
                <p class="mb-3">${surat.perihal}</p>
                
                <h6>Keterangan</h6>
                <p class="mb-3">${surat.keterangan || '-'}</p>
                
                <h6>Tanggal Input</h6>
                <p class="mb-3">${formatDateTime(surat.tanggalInput)}</p>
            </div>
            ${fileSection}
        </div>
    `;
    
    const modal = new bootstrap.Modal(document.getElementById('modalDetailSurat'));
    modal.show();
}

// Download file function
function downloadFile(fileName, fileData) {
    try {
        // Convert base64 to blob
        const byteCharacters = atob(fileData.split(',')[1]);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        
        // Determine MIME type
        let mimeType = 'application/octet-stream';
        if (fileName.toLowerCase().endsWith('.pdf')) {
            mimeType = 'application/pdf';
        } else if (fileName.toLowerCase().endsWith('.doc')) {
            mimeType = 'application/msword';
        } else if (fileName.toLowerCase().endsWith('.docx')) {
            mimeType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        } else if (fileName.toLowerCase().endsWith('.jpg') || fileName.toLowerCase().endsWith('.jpeg')) {
            mimeType = 'image/jpeg';
        } else if (fileName.toLowerCase().endsWith('.png')) {
            mimeType = 'image/png';
        }
        
        const blob = new Blob([byteArray], { type: mimeType });
        const url = URL.createObjectURL(blob);
        
        // Create download link
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showAlert(`File ${fileName} berhasil didownload`, 'success');
    } catch (error) {
        showAlert('Gagal mendownload file', 'danger');
        console.error('Download error:', error);
    }
}

// Pencarian functions
function searchSurat() {
    const keyword = document.getElementById('search-keyword').value.toLowerCase();
    const type = document.getElementById('search-type').value;
    const date = document.getElementById('search-date').value;
    
    let results = [];
    
    if (type === 'all' || type === 'masuk') {
        results = results.concat(suratMasuk.map(surat => ({...surat, type: 'masuk'})));
    }
    
    if (type === 'all' || type === 'keluar') {
        results = results.concat(suratKeluar.map(surat => ({...surat, type: 'keluar'})));
    }
    
    // Filter berdasarkan keyword
    if (keyword) {
        results = results.filter(surat => 
            surat.nomorSurat.toLowerCase().includes(keyword) ||
            surat.perihal.toLowerCase().includes(keyword) ||
            (surat.type === 'masuk' ? surat.pengirim : surat.tujuan).toLowerCase().includes(keyword)
        );
    }
    
    // Filter berdasarkan tanggal
    if (date) {
        results = results.filter(surat => surat.tanggalSurat === date);
    }
    
    displaySearchResults(results);
}

function displaySearchResults(results) {
    const container = document.getElementById('search-results');
    
    if (results.length === 0) {
        container.innerHTML = `
            <div class="alert alert-info">
                <i class="fas fa-search"></i> Tidak ada hasil yang ditemukan
            </div>
        `;
        return;
    }
    
    container.innerHTML = results.map(surat => `
        <div class="search-result-item">
            <div class="row">
                <div class="col-md-8">
                    <h6 class="mb-1">${surat.nomorSurat}</h6>
                    <p class="mb-1"><strong>${surat.type === 'masuk' ? 'Pengirim' : 'Tujuan'}:</strong> ${surat.type === 'masuk' ? surat.pengirim : surat.tujuan}</p>
                    <p class="mb-1"><strong>Perihal:</strong> ${surat.perihal}</p>
                    <small class="text-muted">Tanggal: ${formatDate(surat.tanggalSurat)}</small>
                    ${surat.file ? `<br><small class="text-info"><i class="fas fa-file"></i> ${surat.file.name}</small>` : ''}
                </div>
                <div class="col-md-4 text-end">
                    <span class="badge badge-${surat.type === 'masuk' ? 'info' : 'success'} mb-2">${surat.type === 'masuk' ? 'Surat Masuk' : 'Surat Keluar'}</span>
                    <br>
                    <button class="btn btn-sm btn-info" onclick="viewDetailSurat('${surat.type}', ${surat.type === 'masuk' ? suratMasuk.findIndex(s => s.id === surat.id) : suratKeluar.findIndex(s => s.id === surat.id)})">
                        <i class="fas fa-eye"></i> Detail
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Laporan functions
function loadLaporan() {
    createChart();
    loadStatistik();
}

function createChart() {
    const ctx = document.getElementById('chartSurat').getContext('2d');
    
    // Data untuk chart
    const labels = ['Surat Masuk', 'Surat Keluar'];
    const data = [suratMasuk.length, suratKeluar.length];
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#007bff',
                    '#28a745'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function loadStatistik() {
    const container = document.getElementById('laporan-statistik');
    
    const totalSurat = suratMasuk.length + suratKeluar.length;
    const suratHariIni = [...suratMasuk, ...suratKeluar].filter(surat => 
        surat.tanggalSurat === new Date().toISOString().split('T')[0]
    ).length;
    
    const suratBulanIni = [...suratMasuk, ...suratKeluar].filter(surat => {
        const suratDate = new Date(surat.tanggalSurat);
        const now = new Date();
        return suratDate.getMonth() === now.getMonth() && suratDate.getFullYear() === now.getFullYear();
    }).length;
    
    container.innerHTML = `
        <div class="stat-card">
            <h3>${totalSurat}</h3>
            <p>Total Surat</p>
        </div>
        <div class="stat-card">
            <h3>${suratHariIni}</h3>
            <p>Surat Hari Ini</p>
        </div>
        <div class="stat-card">
            <h3>${suratBulanIni}</h3>
            <p>Surat Bulan Ini</p>
        </div>
        <div class="stat-card">
            <h3>${suratMasuk.length}</h3>
            <p>Surat Masuk</p>
        </div>
        <div class="stat-card">
            <h3>${suratKeluar.length}</h3>
            <p>Surat Keluar</p>
        </div>
    `;
}

// Export function
function exportData() {
    const data = {
        suratMasuk: suratMasuk,
        suratKeluar: suratKeluar,
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arsip-surat-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showAlert('Data berhasil diexport', 'success');
}

// Utility functions
function saveData() {
    localStorage.setItem('suratMasuk', JSON.stringify(suratMasuk));
    localStorage.setItem('suratKeluar', JSON.stringify(suratKeluar));
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// Sample data untuk demo
function loadSampleData() {
    if (suratMasuk.length === 0 && suratKeluar.length === 0) {
        suratMasuk = [
            {
                id: 1,
                nomorSurat: '001/SM/2024',
                tanggalSurat: '2024-01-15',
                pengirim: 'Dinas Pendidikan',
                perihal: 'Undangan Rapat Koordinasi',
                keterangan: 'Rapat koordinasi program pendidikan',
                tanggalInput: '2024-01-15T08:00:00.000Z'
            },
            {
                id: 2,
                nomorSurat: '002/SM/2024',
                tanggalSurat: '2024-01-16',
                pengirim: 'Badan Pengelola Keuangan',
                perihal: 'Laporan Keuangan Triwulan',
                keterangan: 'Laporan keuangan triwulan IV tahun 2023',
                tanggalInput: '2024-01-16T09:30:00.000Z'
            }
        ];
        
        suratKeluar = [
            {
                id: 3,
                nomorSurat: '001/SK/2024',
                tanggalSurat: '2024-01-14',
                tujuan: 'Dinas Kesehatan',
                perihal: 'Permohonan Data Kesehatan',
                keterangan: 'Permohonan data kesehatan masyarakat',
                tanggalInput: '2024-01-14T10:15:00.000Z'
            },
            {
                id: 4,
                nomorSurat: '002/SK/2024',
                tanggalSurat: '2024-01-17',
                tujuan: 'Dinas Sosial',
                perihal: 'Koordinasi Program Bantuan',
                keterangan: 'Koordinasi program bantuan sosial',
                tanggalInput: '2024-01-17T14:20:00.000Z'
            }
        ];
        
        saveData();
        showAlert('Data sample berhasil dimuat', 'info');
    }
}

// Load sample data saat pertama kali
loadSampleData();

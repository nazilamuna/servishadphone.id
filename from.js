// Form Handling JavaScrip  
document.getElementById('reservationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        device: document.getElementById('device').value,
        model: document.getElementById('model').value,
        issue: document.getElementById('issue').value,
        date: document.getElementById('date').value,
        description: document.getElementById('description').value
    };
    
    // Validasi
    for (let key in formData) {
        if (key !== 'description' && !formData[key]) {
            alert(`Harap isi field ${key} yang masih kosong!`);
            return;
        }
    }
    
    // Format pesan
    const message = `*RESERVASI SERVIS HANDPHONE*
    
Nama: ${formData.name}
WhatsApp: ${formData.phone}
Merek HP: ${formData.device}
Model: ${formData.model}
Kerusakan: ${formData.issue}
Tanggal Reservasi: ${formData.date}
Deskripsi: ${formData.description || 'Tidak ada deskripsi tambahan'}

_Saya ingin booking servis via website servisIn._`;
    
    const whatsappURL = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappURL, '_blank');
    alert('Form berhasil! Anda akan diarahkan ke WhatsApp.');
});
// Validate Form Data
function validateForm(data) {
    // Phone number validation regex for Indonesian numbers
    const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,9}$/;
    
    if (!data.name) {
        showNotification('Nama lengkap wajib diisi', 'error');
        return false;
    }
    
    if (!phoneRegex.test(data.phone)) {
        showNotification('Nomor WhatsApp tidak valid', 'error');
        return false;
    }
    
    if (!data.device) {
        showNotification('Pilih merek handphone', 'error');
        return false;
    }
    
    if (!data.model) {
        showNotification('Model handphone wajib diisi', 'error');
        return false;
    }
    
    if (!data.issue) {
        showNotification('Pilih jenis kerusakan', 'error');
        return false;
    }
    
    if (!data.description) {
        showNotification('Deskripsi kerusakan wajib diisi', 'error');
        return false;
    }
    
    if (!data.date) {
        showNotification('Pilih tanggal reservasi', 'error');
        return false;
    }
    
    if (!data.time) {
        showNotification('Pilih waktu reservasi', 'error');
        return false;
    }
    
    return true;
}

// Format Phone Number Input
function formatPhoneNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.startsWith('0')) {
        value = '62' + value.substring(1);
    }
    
    if (value.startsWith('62')) {
        if (value.length > 2) {
            value = value.substring(0, 2) + ' ' + value.substring(2);
        }
        if (value.length > 6) {
            value = value.substring(0, 6) + ' ' + value.substring(6);
        }
        if (value.length > 10) {
            value = value.substring(0, 10) + ' ' + value.substring(10);
        }
        if (value.length > 14) {
            value = value.substring(0, 14);
        }
    }
    
    e.target.value = value;
}

// Create WhatsApp Message
function createWhatsAppMessage(data) {
    return `Halo servisIn Cell 👋

📋 DATA RESERVASI SERVIS

👤 DATA PELANGGAN
Nama: ${data.name}
WhatsApp: ${data.phone}

📱 DATA HANDPHONE
Merek: ${data.device}
Model: ${data.model}
Kerusakan: ${data.issue}
Deskripsi: ${data.description}

📅 JADWAL SERVIS
Tanggal: ${formatDate(data.date)}
Waktu: ${data.time}

🔧 INFORMASI TAMBAHAN
Backup Data: ${data.backup}

Mohon konfirmasi ketersediaan teknisi dan estimasi biaya.
Terima kasih! 🙏`;
}

// Format Date to Indonesian
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
}

// Show Notification
function showNotification(message, type = 'success') {
    const toast = document.getElementById('notificationToast');
    const toastMessage = toast.querySelector('.toast-message');
    
    // Set message and type
    toastMessage.textContent = message;
    toast.className = 'notification-toast';
    
    if (type === 'error') {
        toast.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
    }
    
    // Show toast
    toast.classList.add('show');
    
    // Hide after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 5000);
}

// Reset Form
function resetForm() {
    const form = document.getElementById('reservationForm');
    form.reset();
    
    // Reset date min attribute
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;
}
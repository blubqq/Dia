// == START: JavaScript Logic ==

/**
 * Ini adalah "Database Bot" kita.
 * Kita akan memfilter daftar ini berdasarkan input pengguna.
 */
const botDatabase = [
    {
        nama: 'Ardi',
        umur: 26,
        hobi: ['Olahraga', 'Game', 'Travel'],
        zodiak: 'Leo',
        shio: 'Naga',
        foto: 'https://placehold.co/400x400/667eea/ffffff?text=Ardi&font=inter',
        bio: 'Pecinta basket dan penjelajah dunia digital. Mencari partner mabar sekaligus partner hidup.'
    },
    {
        nama: 'Sinta',
        umur: 24,
        hobi: ['Membaca', 'Masak', 'Musik'],
        zodiak: 'Pisces',
        shio: 'Kelinci',
        foto: 'https://placehold.co/400x400/e83e8c/ffffff?text=Sinta&font=inter',
        bio: 'Pecinta senja, buku, dan alunan indie folk. Percaya bahwa resep rahasia adalah cinta.'
    },
    {
        nama: 'Bima',
        umur: 29,
        hobi: ['Fotografi', 'Travel', 'Musik'],
        zodiak: 'Sagittarius',
        shio: 'Kuda',
        foto: 'https://placehold.co/400x400/4a90e2/ffffff?text=Bima&font=inter',
        bio: 'Menjelajahi dunia, satu jepretan pada satu waktu. Kopi hitam adalah teman terbaikku.'
    },
    {
        nama: 'Lia',
        umur: 20,
        hobi: ['Game', 'Musik'],
        zodiak: 'Gemini',
        shio: 'Monyet',
        foto: 'https://placehold.co/400x400/f5a623/ffffff?text=Lia&font=inter',
        bio: 'Streamer paruh waktu, penikmat musik K-Pop penuh waktu. Ayo main bareng!'
    },
    {
        nama: 'Rian',
        umur: 31,
        hobi: ['Masak', 'Olahraga'],
        zodiak: 'Cancer',
        shio: 'Kambing',
        foto: 'https://placehold.co/400x400/27ae60/ffffff?text=Rian&font=inter',
        bio: 'Chef di dapur sendiri. Percaya bahwa hidup sehat dimulai dari makanan enak. Suka jogging pagi.'
    },
    {
        nama: 'Dewi',
        umur: 27,
        hobi: ['Travel', 'Membaca', 'Fotografi'],
        zodiak: 'Virgo',
        shio: 'Ayam',
        foto: 'https://placehold.co/400x400/8e44ad/ffffff?text=Dewi&font=inter',
        bio: 'Pustakawan yang suka keliling dunia. Selalu ada cerita di setiap tempat yang dikunjungi.'
    },
    {
        nama: 'Gilang',
        umur: 22,
        hobi: ['Musik', 'Olahraga'],
        zodiak: 'Aries',
        shio: 'Macan',
        foto: 'https://placehold.co/400x400/c0392b/ffffff?text=Gilang&font=inter',
        bio: 'Anak band yang hobi futsal. Enerjik, spontan, dan nggak suka hal yang ribet.'
    },
    {
        nama: 'Fara',
        umur: 30,
        hobi: ['Membaca', 'Travel'],
        zodiak: 'Capricorn',
        shio: 'Ular',
        foto: 'https://placehold.co/400x400/16a085/ffffff?text=Fara&font=inter',
        bio: 'Pekerja keras di hari kerja, penjelajah di akhir pekan. Suka diskusi buku filsafat.'
    },
    {
        nama: 'Edo',
        umur: 25,
        hobi: ['Game', 'Masak'],
        zodiak: 'Taurus',
        shio: 'Babi',
        foto: 'https://placehold.co/400x400/d35400/ffffff?text=Edo&font=inter',
        bio: 'Jago masak steak sambil main game. Cari yang bisa diajak kulineran malam.'
    },
    {
        nama: 'Citra',
        umur: 34,
        hobi: ['Olahraga', 'Travel'],
        zodiak: 'Aquarius',
        shio: 'Tikus',
        foto: 'https://placehold.co/400x400/3498db/ffffff?text=Citra&font=inter',
        bio: 'Pelari marathon dan pendaki gunung. Bagiku, hidup adalah petualangan besar.'
    }
    // ... Anda bisa tambahkan lebih banyak bot di sini
];

// Menunggu seluruh halaman dimuat sebelum menjalankan skrip
document.addEventListener('DOMContentLoaded', () => {

    // Ambil elemen-elemen penting dari HTML
    const searchForm = document.getElementById('searchForm');
    const resultsContainer = document.getElementById('results');
    const noResultsMessage = document.getElementById('noResultsMessage');

    // Tambahkan 'event listener' saat form disubmit (tombol 'Cari' diklik)
    searchForm.addEventListener('submit', (e) => {
        // Mencegah halaman me-refresh saat tombol diklik
        e.preventDefault(); 

        // 1. Ambil semua nilai dari filter
        const hobiPilihan = document.getElementById('hobi').value;
        const umurPilihan = document.getElementById('umur').value;
        const zodiakPilihan = document.getElementById('zodiak').value;
        const shioPilihan = document.getElementById('shio').value;

        // 2. Logika untuk mem-parsing rentang umur
        let minAge, maxAge;
        if (umurPilihan === '33+') {
            minAge = 33;
            maxAge = 99; // Anggap umur maksimal 99
        } else {
            // Pisahkan string '18-22' menjadi [18, 22]
            const rentang = umurPilihan.split('-');
            minAge = parseInt(rentang[0]);
            maxAge = parseInt(rentang[1]);
        }

        // 3. Kosongkan hasil pencarian sebelumnya
        resultsContainer.innerHTML = '';
        noResultsMessage.style.display = 'none'; // Sembunyikan pesan 'tidak ketemu'

        // 4. Proses Filter Database Bot
        const matches = botDatabase.filter(bot => {
            // Cek kriteria satu per satu
            const hobiMatch = bot.hobi.includes(hobiPilihan);
            const ageMatch = bot.umur >= minAge && bot.umur <= maxAge;
            const zodiakMatch = bot.zodiak === zodiakPilihan;
            const shioMatch = bot.shio === shioPilihan;

            // Harus cocok SEMUA kriteria
            return hobiMatch && ageMatch && zodiakMatch && shioMatch;
        });

        // 5. Tampilkan hasil
        if (matches.length === 0) {
            // Jika tidak ada yang cocok
            noResultsMessage.style.display = 'block';
        } else {
            // Jika ada yang cocok, panggil fungsi displayResults
            displayResults(matches);
        }
    });

    /**
     * Fungsi untuk menampilkan hasil yang cocok ke dalam HTML
     * @param {Array} matches - Array berisi objek bot yang cocok
     */
    function displayResults(matches) {
        // Hapus penundaan animasi jika ada
        let animationDelay = 0; 

        // Loop untuk setiap bot yang cocok
        matches.forEach(bot => {
            // Membuat tag hobi
            // Ini akan mengubah ['Game', 'Masak'] menjadi
            // <span class="tag">Game</span><span class="tag">Masak</span>
            const hobiTags = bot.hobi.map(h => `<span class="tag">${h}</span>`).join('');

            // Buat kartu HTML untuk bot
            const cardHTML = `
                <div class="profile-card" style="animation-delay: ${animationDelay}s">
                    <img src="${bot.foto}" alt="${bot.nama}" onerror="this.src='https://placehold.co/400x400/ccc/ffffff?text=Foto+Gagal+Dimuat&font=inter';">
                    <div class="profile-info">
                        <h2 class="profile-name">${bot.nama}</h2>
                        <p class="profile-bio">${bot.bio}</p>
                        <div class="profile-tags">
                            <span class="tag umur">🎂 ${bot.umur} Thn</span>
                            <span class="tag zodiak">✨ ${bot.zodiak}</span>
                            <span class="tag shio">🧧 ${bot.shio}</span>
                            ${hobiTags}
                        </div>
                    </div>
                </div>
            `;

            // Tambahkan kartu ke dalam kontainer hasil
            resultsContainer.innerHTML += cardHTML;
            animationDelay += 0.1; // Tambah penundaan sedikit untuk efek beruntun
        });
    }

});
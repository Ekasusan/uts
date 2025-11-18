fetch('/api/destinasi')
    .then(res => res.json())
    .then(data => {

        // ================================
        // 1. Tabel Data Destinasi
        // ================================
        let tbody = document.querySelector('#tabelDestinasi tbody');
        tbody.innerHTML = "";  // kosongkan dulu

        data.forEach(d => {
            tbody.innerHTML += `
            <tr>
                <td>${d.nama}</td>
                <td>${d.kecamatan}</td>
                <td>${d.tipe}</td>
                <td>${d.pengunjung}</td>
            </tr>`;
        });


        // ================================
        // 2. Grafik Jumlah Destinasi per Kecamatan
        // ================================
        let kecamatanCount = {};

        data.forEach(d => {
            kecamatanCount[d.kecamatan] = (kecamatanCount[d.kecamatan] || 0) + 1;
        });

        new Chart(document.getElementById('chartKecamatan'), {
            type: 'bar',
            data: {
                labels: Object.keys(kecamatanCount),
                datasets: [{
                    label: "Jumlah Destinasi",
                    data: Object.values(kecamatanCount),
                }]
            }
        });


        // ================================
        // 3. Grafik Top 5 Destinasi
        // ================================
        let top = [...data]
            .sort((a, b) => b.pengunjung - a.pengunjung)
            .slice(0, 5);

        new Chart(document.getElementById('chartTop'), {
            type: 'bar',
            data: {
                labels: top.map(d => d.nama),
                datasets: [{
                    label: "Pengunjung",
                    data: top.map(d => d.pengunjung)
                }]
            }
        });

    })
    .catch(err => console.error("Gagal mengambil data:", err));

(() => {
  'use strict';

  const STORAGE_KEY = 'corenetwork_business_suite_v1';

  const PAGE_META = {
    dashboard: { title: 'Dashboard', crumb: 'DASHBOARD' },
    profile:   { title: 'Company Profile', crumb: 'COMPANY PROFILE' },
    services:  { title: 'Layanan', crumb: 'LAYANAN' },
    portfolio: { title: 'Portfolio', crumb: 'PORTFOLIO' },
    clients:   { title: 'Pelanggan', crumb: 'PELANGGAN' },
    projects:  { title: 'Proyek', crumb: 'PROYEK' },
    quotes:    { title: 'Penawaran', crumb: 'PENAWARAN' },
    inventory: { title: 'Inventaris', crumb: 'INVENTARIS' },
    finance:   { title: 'Keuangan', crumb: 'KEUANGAN' },
    reports:   { title: 'Laporan', crumb: 'LAPORAN' },
    settings:  { title: 'Pengaturan', crumb: 'PENGATURAN' },
  };

  function seedData() {
    return {
      profile: {
        name: 'CV. CORENETWORK',
        tagline: 'Connecting Technology, Building the Future.',
        sector: 'IT Infrastructure, Networking, CCTV & Software Solutions',
        description:
          'Mitra teknologi terpercaya untuk instalasi jaringan fiber optik, sistem keamanan CCTV, pengembangan aplikasi bisnis, serta pemeliharaan infrastruktur IT bagi perusahaan, sekolah, dan instansi.',
        vision: 'Menjadi perusahaan solusi teknologi dan jaringan terdepan yang andal, efisien, dan berdampak nyata di Indonesia.',
        mission: 'Menyediakan layanan instalasi dan pengembangan sistem berkualitas tinggi, respons cepat, serta dukungan purna jual berkelanjutan.',
        address: 'Jl. Teknologi Raya No. 18, Surabaya, Jawa Timur',
        phone: '+62 812-3456-7890',
        email: 'halo@corenetwork.id',
        website: 'https://corenetwork.id',
        npwp: '01.234.567.8-601.000',
        established: '2021',
      },
      settings: {
        ownerName: 'Owner',
        ownerRole: 'Administrator',
        ownerInitials: 'OW',
        quotePrefix: 'CN-QT',
        defaultTaxPct: 11,
      },
      services: [
        {
          id: 'srv-1',
          name: 'Instalasi Jaringan LAN & Fiber Optik',
          category: 'Jaringan',
          price: 4500000,
          unit: 'paket',
          description: 'Perencanaan topologi, penarikan kabel UTP/FO, terminasi rack server, dan pengujian kecepatan jaringan.',
        },
        {
          id: 'srv-2',
          name: 'Paket CCTV IP Camera 8 Channel',
          category: 'Keamanan',
          price: 8500000,
          unit: 'paket',
          description: 'Pemasangan 8 kamera IP outdoor/indoor, NVR, konfigurasi monitoring jarak jauh via smartphone.',
        },
        {
          id: 'srv-3',
          name: 'Pembuatan Website & Aplikasi Bisnis',
          category: 'Software',
          price: 12000000,
          unit: 'proyek',
          description: 'Pengembangan web profil perusahaan, sistem kasir/inventory, atau dashboard manajemen sesuai kebutuhan.',
        },
        {
          id: 'srv-4',
          name: 'Maintenance IT & Mikrotik Bulanan',
          category: 'Managed Service',
          price: 2500000,
          unit: 'bulan',
          description: 'Monitoring router Mikrotik, manajemen bandwidth, backup konfigurasi, dan kunjungan teknis berkala.',
        },
      ],
      portfolio: [
        {
          id: 'ptf-1',
          title: 'Upgrade Backbone Fiber Optik Kampus',
          client: 'Politeknik Harapan Bangsa',
          category: 'Jaringan',
          year: '2026',
          summary: 'Integrasi 6 gedung menggunakan jalur fiber optik 10Gbps dan manajemen VLAN terpusat.',
          impact: 'Downtime jaringan turun hingga 92% dalam 3 bulan pertama.',
        },
        {
          id: 'ptf-2',
          title: 'Sistem CCTV & Akses Kontrol Gudang',
          client: 'PT. Sinar Logistik Nusantara',
          category: 'Keamanan',
          year: '2026',
          summary: 'Pemasangan 24 titik kamera IP 4MP dengan perekaman NVR RAID dan akses pintu RFID.',
          impact: 'Pengawasan 24/7 terintegrasi langsung ke ruang keamanan pusat.',
        },
        {
          id: 'ptf-3',
          title: 'Aplikasi Inventory & Penawaran Web',
          client: 'CV. Mandiri Teknik',
          category: 'Software',
          year: '2025',
          summary: 'Digitalisasi pencatatan stok sparepart, riwayat servis, dan cetak penawaran otomatis.',
          impact: 'Waktu penyusunan laporan stok berkurang dari 2 hari menjadi 10 menit.',
        },
      ],
      clients: [
        {
          id: 'cli-1',
          name: 'PT. Sinar Logistik Nusantara',
          pic: 'Budi Santoso',
          phone: '0811-2233-4455',
          email: 'it@sinarlogistik.co.id',
          address: 'Kawasan Industri Rungkut, Surabaya',
          status: 'Aktif',
        },
        {
          id: 'cli-2',
          name: 'Politeknik Harapan Bangsa',
          pic: 'Rina Wijaya',
          phone: '0813-9988-7766',
          email: 'sarpras@phb.ac.id',
          address: 'Jl. Ahmad Yani No. 45, Sidoarjo',
          status: 'Aktif',
        },
        {
          id: 'cli-3',
          name: 'Klinik Sehat Sentosa',
          pic: 'dr. Arif Pratama',
          phone: '0852-4455-6677',
          email: 'admin@kliniksentosa.id',
          address: 'Jl. Diponegoro No. 12, Gresik',
          status: 'Prospek',
        },
      ],
      projects: [
        {
          id: 'prj-1',
          name: 'Integrasi Jaringan Gedung B',
          clientId: 'cli-2',
          clientName: 'Politeknik Harapan Bangsa',
          value: 45000000,
          deadline: '2027-01-20',
          progress: 70,
          status: 'Berjalan',
          notes: 'Penarikan FO selesai, tahap konfigurasi switch core & VLAN.',
        },
        {
          id: 'prj-2',
          name: 'Penambahan 8 Kamera Area Bongkar Muat',
          clientId: 'cli-1',
          clientName: 'PT. Sinar Logistik Nusantara',
          value: 16500000,
          deadline: '2027-01-12',
          progress: 40,
          status: 'Berjalan',
          notes: 'Menunggu pengiriman bracket tiang outdoor.',
        },
        {
          id: 'prj-3',
          name: 'Setup Wi-Fi & Kasir Klinik',
          clientId: 'cli-3',
          clientName: 'Klinik Sehat Sentosa',
          value: 9800000,
          deadline: '2027-02-05',
          progress: 15,
          status: 'Perencanaan',
          notes: 'Survey lokasi dijadwalkan awal Januari.',
        },
        {
          id: 'prj-4',
          name: 'Audit & Optimasi Mikrotik Kantor Pusat',
          clientId: 'cli-1',
          clientName: 'PT. Sinar Logistik Nusantara',
          value: 7500000,
          deadline: '2026-12-20',
          progress: 100,
          status: 'Selesai',
          notes: 'Failover dual ISP berjalan normal.',
        },
      ],
      quotes: [
        {
          id: 'qt-1',
          number: 'CN-QT-2026-001',
          date: '2026-12-28',
          clientName: 'Klinik Sehat Sentosa',
          taxPct: 11,
          status: 'Terkirim',
          notes: 'Harga berlaku selama 14 hari kalender sejak tanggal penawaran.',
          items: [
            { name: 'Instalasi Jaringan LAN & Access Point', qty: 1, price: 4800000 },
            { name: 'Router Mikrotik RB4011 + Konfigurasi', qty: 1, price: 3800000 },
            { name: 'Jasa Terminasi & Testing', qty: 1, price: 1200000 },
          ],
        },
        {
          id: 'qt-2',
          number: 'CN-QT-2026-002',
          date: '2026-12-22',
          clientName: 'PT. Sinar Logistik Nusantara',
          taxPct: 11,
          status: 'Disetujui',
          notes: 'Pembayaran DP 50% sebelum instalasi dimulai.',
          items: [
            { name: 'IP Camera Outdoor 4MP PoE', qty: 8, price: 1150000 },
            { name: 'Kabel UTP Cat6 Outdoor (roll)', qty: 2, price: 1850000 },
            { name: 'Jasa Pemasangan & Konfigurasi NVR', qty: 1, price: 3600000 },
          ],
        },
      ],
      inventory: [
        { id: 'inv-1', sku: 'NET-MK-4011', name: 'Mikrotik RB4011iGS+RM', category: 'Router', stock: 3, minStock: 4, price: 3450000, location: 'Rak A-1' },
        { id: 'inv-2', sku: 'NET-UTP-C6', name: 'Kabel UTP Cat6 305m', category: 'Kabel', stock: 12, minStock: 5, price: 1550000, location: 'Rak B-2' },
        { id: 'inv-3', sku: 'SEC-IPC-4M', name: 'IP Camera Outdoor 4MP PoE', category: 'CCTV', stock: 6, minStock: 6, price: 890000, location: 'Rak C-1' },
        { id: 'inv-4', sku: 'NET-SFP-10G', name: 'Transceiver SFP+ 10G Singlemode', category: 'Fiber Optik', stock: 2, minStock: 5, price: 420000, location: 'Laci A-3' },
        { id: 'inv-5', sku: 'NET-SW-24P', name: 'Switch Managed 24 Port PoE+', category: 'Switch', stock: 5, minStock: 2, price: 4100000, location: 'Rak A-2' },
      ],
      finance: [
        { id: 'fin-1', date: '2026-07-15', type: 'income', category: 'Proyek', description: 'Pelunasan Maintenance Tahunan Kampus', reference: 'Politeknik Harapan Bangsa', amount: 28000000 },
        { id: 'fin-2', date: '2026-07-20', type: 'expense', category: 'Operasional', description: 'Pembelian Kabel & Konektor FO', reference: 'Distributor Utama', amount: 11500000 },
        { id: 'fin-3', date: '2026-08-10', type: 'income', category: 'Proyek', description: 'Instalasi CCTV Tahap 1', reference: 'PT. Sinar Logistik Nusantara', amount: 34000000 },
        { id: 'fin-4', date: '2026-08-25', type: 'expense', category: 'Gaji', description: 'Gaji Tim Teknisi Agustus', reference: 'Internal', amount: 16000000 },
        { id: 'fin-5', date: '2026-09-12', type: 'income', category: 'Layanan', description: 'Kontrak Maintenance IT Q3', reference: 'CV. Mandiri Teknik', amount: 19500000 },
        { id: 'fin-6', date: '2026-09-28', type: 'expense', category: 'Inventaris', description: 'Restok Switch & Transceiver', reference: 'Vendor Jaringan', amount: 12800000 },
        { id: 'fin-7', date: '2026-10-14', type: 'income', category: 'Proyek', description: 'Pengembangan Sistem Web Inventory', reference: 'CV. Mandiri Teknik', amount: 24000000 },
        { id: 'fin-8', date: '2026-10-22', type: 'expense', category: 'Operasional', description: 'Sewa Kendaraan & Akomodasi Lapangan', reference: 'Operasional', amount: 7400000 },
        { id: 'fin-9', date: '2026-11-18', type: 'income', category: 'Proyek', description: 'DP 50% Integrasi Jaringan Gedung B', reference: 'Politeknik Harapan Bangsa', amount: 22500000 },
        { id: 'fin-10', date: '2026-11-27', type: 'expense', category: 'Inventaris', description: 'Pengadaan IP Camera & NVR', reference: 'Distributor CCTV', amount: 14200000 },
        { id: 'fin-11', date: '2026-12-10', type: 'income', category: 'Proyek', description: 'Audit & Optimasi Mikrotik', reference: 'PT. Sinar Logistik Nusantara', amount: 7500000 },
        { id: 'fin-12', date: '2026-12-20', type: 'income', category: 'Penawaran', description: 'DP 50% Penambahan 8 Kamera', reference: 'PT. Sinar Logistik Nusantara', amount: 8250000 },
        { id: 'fin-13', date: '2026-12-24', type: 'expense', category: 'Gaji', description: 'Gaji & Tunjangan Tim Desember', reference: 'Internal', amount: 17500000 },
      ],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return seedData();
      const parsed = JSON.parse(raw);
      const base = seedData();
      return {
        profile: { ...base.profile, ...(parsed.profile || {}) },
        settings: { ...base.settings, ...(parsed.settings || {}) },
        services: Array.isArray(parsed.services) ? parsed.services : base.services,
        portfolio: Array.isArray(parsed.portfolio) ? parsed.portfolio : base.portfolio,
        clients: Array.isArray(parsed.clients) ? parsed.clients : base.clients,
        projects: Array.isArray(parsed.projects) ? parsed.projects : base.projects,
        quotes: Array.isArray(parsed.quotes) ? parsed.quotes : base.quotes,
        inventory: Array.isArray(parsed.inventory) ? parsed.inventory : base.inventory,
        finance: Array.isArray(parsed.finance) ? parsed.finance : base.finance,
      };
    } catch {
      return seedData();
    }
  }

  let state = loadState();
  let currentPage = 'dashboard';
  let uiFilters = {
    services: '',
    portfolio: '',
    clients: '',
    clientsStatus: 'Semua',
    projects: '',
    projectsStatus: 'Semua',
    quotes: '',
    inventory: '',
    finance: '',
    financeType: 'Semua',
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      toast('Gagal menyimpan ke localStorage (kapasitas penuh).', true);
    }
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function rupiah(n) {
    const num = Number(n) || 0;
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function formatDate(iso) {
    if (!iso) return '-';
    const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
    if (Number.isNaN(d.getTime())) return esc(iso);
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function toast(msg, isError = false) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast show' + (isError ? ' error' : '');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      el.classList.remove('show');
    }, 2800);
  }

  function openModal(title, bodyHtml, wide = false) {
    const backdrop = $('#modalBackdrop');
    const modal = $('#modal');
    modal.className = wide ? 'modal wide' : 'modal';
    modal.innerHTML = `
      <div class="modal-head">
        <h3>${esc(title)}</h3>
        <button type="button" class="modal-close" data-close-modal aria-label="Tutup">✕</button>
      </div>
      <div>${bodyHtml}</div>
    `;
    backdrop.classList.add('open');
  }

  function closeModal() {
    $('#modalBackdrop').classList.remove('open');
    $('#modal').innerHTML = '';
  }

  function statusBadge(status) {
    const map = {
      Aktif: 'badge-green',
      Disetujui: 'badge-green',
      Selesai: 'badge-green',
      Prospek: 'badge-blue',
      Berjalan: 'badge-blue',
      Terkirim: 'badge-blue',
      Perencanaan: 'badge-amber',
      Draft: 'badge-slate',
      Tertunda: 'badge-amber',
      Nonaktif: 'badge-slate',
      Ditolak: 'badge-red',
    };
    const cls = map[status] || 'badge-slate';
    return `<span class="badge ${cls}">${esc(status)}</span>`;
  }

  function calcQuoteTotals(q) {
    const subtotal = (q.items || []).reduce(
      (sum, it) => sum + (Number(it.qty) || 0) * (Number(it.price) || 0),
      0
    );
    const taxPct = Number(q.taxPct) || 0;
    const tax = Math.round(subtotal * (taxPct / 100));
    return { subtotal, taxPct, tax, total: subtotal + tax };
  }

  function calcFinanceSummary() {
    const income = state.finance
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + (Number(t.amount) || 0), 0);
    const expense = state.finance
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + (Number(t.amount) || 0), 0);
    return { income, expense, net: income - expense };
  }

  function getMonthlyChartData() {
    const map = new Map();
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('id-ID', { month: 'short' });
      map.set(key, { key, label, in: 0, out: 0 });
    }
    state.finance.forEach((t) => {
      const key = String(t.date || '').slice(0, 7);
      if (!map.has(key)) return;
      const bucket = map.get(key);
      if (t.type === 'income') bucket.in += Number(t.amount) || 0;
      else bucket.out += Number(t.amount) || 0;
    });
    return Array.from(map.values());
  }

  function renderBarChartHtml(months) {
    const maxVal = Math.max(1, ...months.flatMap((m) => [m.in, m.out]));
    return `
      <div class="chart-bars">
        ${months
          .map((m) => {
            const hIn = Math.max(m.in > 0 ? 6 : 2, Math.round((m.in / maxVal) * 155));
            const hOut = Math.max(m.out > 0 ? 6 : 2, Math.round((m.out / maxVal) * 155));
            return `
              <div class="bar-col" title="${esc(m.label)} — Masuk: ${esc(rupiah(m.in))}, Keluar: ${esc(rupiah(m.out))}">
                <div class="bar-pair">
                  <div class="bar in" style="height:${hIn}px"></div>
                  <div class="bar out" style="height:${hOut}px"></div>
                </div>
                <div class="bar-label">${esc(m.label)}</div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function syncTopbar() {
    const todayEl = $('#today');
    if (todayEl) {
      todayEl.textContent = new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    }
    const avatar = $('.top-actions .avatar');
    const nameEl = $('.top-actions > div:last-child b');
    const roleEl = $('.top-actions > div:last-child small');
    if (avatar) avatar.textContent = (state.settings.ownerInitials || 'OW').slice(0, 2).toUpperCase();
    if (nameEl) nameEl.textContent = state.settings.ownerName || 'Owner';
    if (roleEl) roleEl.textContent = state.settings.ownerRole || 'Administrator';
  }

  function navigate(page) {
    if (!PAGE_META[page]) page = 'dashboard';
    currentPage = page;
    $('#crumb').textContent = PAGE_META[page].crumb;
    $('#pageTitle').textContent = PAGE_META[page].title;
    $$('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.page === page);
    });
    // Close mobile sidebar
    $('#sidebar').classList.remove('open');
    const ov = $('#sidebarOverlay');
    if (ov) ov.classList.remove('open');
    renderPage();
  }

  /* ==================== PAGE RENDERERS ==================== */

  function renderDashboard() {
    const fin = calcFinanceSummary();
    const activeProjects = state.projects.filter((p) => p.status === 'Berjalan' || p.status === 'Perencanaan');
    const lowStock = state.inventory.filter((i) => Number(i.stock) <= Number(i.minStock));
    const recentFinance = [...state.finance].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 5);
    const months = getMonthlyChartData();

    return `
      <div class="page-head">
        <p>Ringkasan operasional <b>${esc(state.profile.name)}</b> yang tersimpan otomatis di browser Anda.</p>
        <div class="flex">
          <button class="btn btn-secondary" data-nav="quotes">▤ Buat Penawaran</button>
          <button class="btn btn-primary" data-nav="projects">+ Kelola Proyek</button>
        </div>
      </div>

      <div class="grid grid-4">
        <div class="kpi green">
          <div class="label">Total Pemasukan</div>
          <div class="value">${rupiah(fin.income)}</div>
          <div class="sub">${state.finance.filter((t) => t.type === 'income').length} transaksi masuk</div>
        </div>
        <div class="kpi red">
          <div class="label">Total Pengeluaran</div>
          <div class="value">${rupiah(fin.expense)}</div>
          <div class="sub">${state.finance.filter((t) => t.type === 'expense').length} transaksi keluar</div>
        </div>
        <div class="kpi">
          <div class="label">Laba / Saldo Bersih</div>
          <div class="value ${fin.net < 0 ? 'text-danger' : ''}">${rupiah(fin.net)}</div>
          <div class="sub">Margin ${fin.income > 0 ? Math.round((fin.net / fin.income) * 100) : 0}%</div>
        </div>
        <div class="kpi amber">
          <div class="label">Proyek Aktif</div>
          <div class="value">${activeProjects.length}</div>
          <div class="sub">${state.clients.length} pelanggan · ${lowStock.length} stok menipis</div>
        </div>
      </div>

      <div class="grid grid-main mt-16">
        <div class="card">
          <div class="card-head">
            <div>
              <h2>Arus Kas 6 Bulan Terakhir</h2>
              <small>Perbandingan pemasukan dan pengeluaran bulanan</small>
            </div>
            <div class="legend">
              <span><i style="background:#2563eb"></i>Masuk</span>
              <span><i style="background:#e11d48"></i>Keluar</span>
            </div>
          </div>
          ${renderBarChartHtml(months)}
        </div>

        <div class="card">
          <div class="card-head">
            <div>
              <h2>Peringatan Stok Menipis</h2>
              <small>Barang di bawah atau sama dengan batas minimum</small>
            </div>
            <button class="btn btn-secondary btn-sm" data-nav="inventory">Lihat Semua</button>
          </div>
          ${
            lowStock.length
              ? `<div class="info-list">
                  ${lowStock
                    .slice(0, 5)
                    .map(
                      (item) => `
                        <div class="info-row">
                          <div>
                            <b>${esc(item.name)}</b>
                            <div class="cell-sub">${esc(item.sku)} · ${esc(item.location)}</div>
                          </div>
                          <span class="badge badge-red">${Number(item.stock)} / min ${Number(item.minStock)}</span>
                        </div>
                      `
                    )
                    .join('')}
                </div>`
              : `<div class="empty"><b>Semua stok aman</b>Tidak ada item di bawah batas minimum.</div>`
          }
        </div>
      </div>

      <div class="grid grid-main mt-16">
        <div class="card">
          <div class="card-head">
            <div>
              <h2>Proyek Berjalan</h2>
              <small>Pantauan progres dan tenggat terdekat</small>
            </div>
            <button class="btn btn-secondary btn-sm" data-nav="projects">Buka Proyek</button>
          </div>
          ${
            activeProjects.length
              ? `<div class="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Proyek</th>
                        <th>Klien</th>
                        <th>Progres</th>
                        <th>Tenggat</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${activeProjects
                        .slice(0, 5)
                        .map(
                          (p) => `
                            <tr>
                              <td class="cell-title">${esc(p.name)}</td>
                              <td>${esc(p.clientName || '-')}</td>
                              <td>
                                <div class="flex" style="gap:8px;flex-wrap:nowrap">
                                  <div class="progress ${Number(p.progress) >= 100 ? 'done' : ''}"><span style="width:${Math.min(100, Math.max(0, Number(p.progress) || 0))}%"></span></div>
                                  <small class="fw-600">${Number(p.progress) || 0}%</small>
                                </div>
                              </td>
                              <td>${formatDate(p.deadline)}</td>
                              <td>${statusBadge(p.status)}</td>
                            </tr>
                          `
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>`
              : `<div class="empty"><b>Tidak ada proyek aktif</b>Tambahkan proyek baru untuk mulai melacak progres.</div>`
          }
        </div>

        <div class="card">
          <div class="card-head">
            <div>
              <h2>Transaksi Terbaru</h2>
              <small>5 catatan keuangan terakhir</small>
            </div>
            <button class="btn btn-secondary btn-sm" data-nav="finance">Keuangan</button>
          </div>
          ${
            recentFinance.length
              ? `<div class="info-list">
                  ${recentFinance
                    .map(
                      (t) => `
                        <div class="info-row">
                          <div>
                            <b>${esc(t.description)}</b>
                            <div class="cell-sub">${formatDate(t.date)} · ${esc(t.category)}</div>
                          </div>
                          <b class="${t.type === 'income' ? 'text-success' : 'text-danger'}">
                            ${t.type === 'income' ? '+' : '-'}${rupiah(t.amount)}
                          </b>
                        </div>
                      `
                    )
                    .join('')}
                </div>`
              : `<div class="empty"><b>Belum ada transaksi</b>Catat pemasukan atau pengeluaran pertama Anda.</div>`
          }
        </div>
      </div>
    `;
  }

  function renderProfile() {
    const p = state.profile;
    return `
      <div class="hero">
        <div>
          <span class="tag">${esc(p.sector)}</span>
          <h2>${esc(p.name)}</h2>
          <p>${esc(p.tagline)}</p>
        </div>
        <button class="btn btn-primary" data-action="edit-profile">✎ Edit Company Profile</button>
      </div>

      <div class="grid grid-main">
        <div class="card">
          <div class="card-head">
            <h2>Tentang Perusahaan</h2>
            <small>Berdiri sejak ${esc(p.established || '-')}</small>
          </div>
          <p style="margin:0 0 16px;color:#334155">${esc(p.description)}</p>
          <div class="grid grid-2">
            <div class="card" style="background:var(--surface-2);box-shadow:none">
              <div class="eyebrow mb-12">VISI</div>
              <p style="margin:0;color:#334155">${esc(p.vision)}</p>
            </div>
            <div class="card" style="background:var(--surface-2);box-shadow:none">
              <div class="eyebrow mb-12">MISI</div>
              <p style="margin:0;color:#334155">${esc(p.mission)}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h2>Informasi Kontak & Legalitas</h2></div>
          <div class="info-list">
            <div class="info-row"><span>Alamat</span><b>${esc(p.address)}</b></div>
            <div class="info-row"><span>Telepon / WA</span><b>${esc(p.phone)}</b></div>
            <div class="info-row"><span>Email</span><b>${esc(p.email)}</b></div>
            <div class="info-row"><span>Website</span><b>${esc(p.website)}</b></div>
            <div class="info-row"><span>NPWP</span><b>${esc(p.npwp)}</b></div>
            <div class="info-row"><span>Layanan Tersedia</span><b>${state.services.length} layanan</b></div>
            <div class="info-row"><span>Portfolio Tercatat</span><b>${state.portfolio.length} proyek</b></div>
          </div>
        </div>
      </div>
    `;
  }

  function renderServices() {
    const q = uiFilters.services.trim().toLowerCase();
    const list = state.services.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
    return `
      <div class="page-head">
        <p>Katalog layanan dan estimasi harga standar yang ditawarkan perusahaan.</p>
        <button class="btn btn-primary" data-action="new-service">+ Tambah Layanan</button>
      </div>
      <div class="toolbar">
        <input class="input search-box" placeholder="Cari layanan atau kategori..." value="${esc(uiFilters.services)}" data-filter="services">
      </div>
      ${
        list.length
          ? `<div class="grid grid-3">
              ${list
                .map(
                  (s) => `
                    <div class="item-card">
                      <div class="flex-between">
                        <span class="badge badge-blue">${esc(s.category)}</span>
                        <div class="flex">
                          <button class="btn btn-secondary btn-sm btn-icon" data-action="edit-service" data-id="${esc(s.id)}" title="Edit">✎</button>
                          <button class="btn btn-danger btn-sm btn-icon" data-action="del-service" data-id="${esc(s.id)}" title="Hapus">🗑</button>
                        </div>
                      </div>
                      <h3>${esc(s.name)}</h3>
                      <p>${esc(s.description)}</p>
                      <div class="item-price">${rupiah(s.price)} <small>/ ${esc(s.unit)}</small></div>
                    </div>
                  `
                )
                .join('')}
            </div>`
          : `<div class="card empty"><b>Layanan tidak ditemukan</b>Coba kata kunci lain atau tambahkan layanan baru.</div>`
      }
    `;
  }

  function renderPortfolio() {
    const q = uiFilters.portfolio.trim().toLowerCase();
    const list = state.portfolio.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
    return `
      <div class="page-head">
        <p>Rekam jejak proyek unggulan dan studi kasus keberhasilan klien.</p>
        <button class="btn btn-primary" data-action="new-portfolio">+ Tambah Portfolio</button>
      </div>
      <div class="toolbar">
        <input class="input search-box" placeholder="Cari judul, klien, atau kategori..." value="${esc(uiFilters.portfolio)}" data-filter="portfolio">
      </div>
      ${
        list.length
          ? `<div class="grid grid-3">
              ${list
                .map(
                  (p) => `
                    <div class="item-card">
                      <div class="flex-between">
                        <div class="flex">
                          <span class="badge badge-blue">${esc(p.category)}</span>
                          <span class="badge badge-slate">${esc(p.year)}</span>
                        </div>
                        <div class="flex">
                          <button class="btn btn-secondary btn-sm btn-icon" data-action="edit-portfolio" data-id="${esc(p.id)}" title="Edit">✎</button>
                          <button class="btn btn-danger btn-sm btn-icon" data-action="del-portfolio" data-id="${esc(p.id)}" title="Hapus">🗑</button>
                        </div>
                      </div>
                      <h3>${esc(p.title)}</h3>
                      <div class="cell-sub fw-600">Klien: ${esc(p.client)}</div>
                      <p>${esc(p.summary)}</p>
                      ${p.impact ? `<div class="info-row" style="padding:8px 10px"><span>Dampak: <b>${esc(p.impact)}</b></span></div>` : ''}
                    </div>
                  `
                )
                .join('')}
            </div>`
          : `<div class="card empty"><b>Portfolio tidak ditemukan</b>Tambahkan studi kasus proyek terbaik Anda.</div>`
      }
    `;
  }

  function renderClients() {
    const q = uiFilters.clients.trim().toLowerCase();
    const st = uiFilters.clientsStatus;
    const list = state.clients.filter((c) => {
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.pic.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q);
      const matchS = st === 'Semua' || c.status === st;
      return matchQ && matchS;
    });

    return `
      <div class="page-head">
        <p>Database pelanggan, instansi, dan prospek bisnis aktif.</p>
        <button class="btn btn-primary" data-action="new-client">+ Tambah Pelanggan</button>
      </div>
      <div class="toolbar">
        <input class="input search-box" placeholder="Cari nama, PIC, atau email..." value="${esc(uiFilters.clients)}" data-filter="clients">
        <select class="input" style="max-width:170px" data-filter-select="clientsStatus">
          ${['Semua', 'Aktif', 'Prospek', 'Nonaktif'].map((s) => `<option ${st === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="table-wrap">
        ${
          list.length
            ? `<table>
                <thead>
                  <tr>
                    <th>Nama Perusahaan / Instansi</th>
                    <th>PIC</th>
                    <th>Kontak</th>
                    <th>Alamat</th>
                    <th>Status</th>
                    <th class="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  ${list
                    .map(
                      (c) => `
                        <tr>
                          <td class="cell-title">${esc(c.name)}</td>
                          <td>${esc(c.pic || '-')}</td>
                          <td>
                            <div>${esc(c.phone || '-')}</div>
                            <div class="cell-sub">${esc(c.email || '-')}</div>
                          </td>
                          <td>${esc(c.address || '-')}</td>
                          <td>${statusBadge(c.status)}</td>
                          <td class="text-right">
                            <button class="btn btn-secondary btn-sm" data-action="edit-client" data-id="${esc(c.id)}">Edit</button>
                            <button class="btn btn-danger btn-sm" data-action="del-client" data-id="${esc(c.id)}">Hapus</button>
                          </td>
                        </tr>
                      `
                    )
                    .join('')}
                </tbody>
              </table>`
            : `<div class="empty"><b>Tidak ada pelanggan cocok</b>Tambahkan pelanggan baru atau ubah filter pencarian.</div>`
        }
      </div>
    `;
  }

  function renderProjects() {
    const q = uiFilters.projects.trim().toLowerCase();
    const st = uiFilters.projectsStatus;
    const list = state.projects.filter((p) => {
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.clientName || '').toLowerCase().includes(q);
      const matchS = st === 'Semua' || p.status === st;
      return matchQ && matchS;
    });
    const totalVal = list.reduce((s, p) => s + (Number(p.value) || 0), 0);

    return `
      <div class="page-head">
        <p>Total nilai proyek yang ditampilkan: <b>${rupiah(totalVal)}</b> (${list.length} proyek)</p>
        <button class="btn btn-primary" data-action="new-project">+ Tambah Proyek</button>
      </div>
      <div class="toolbar">
        <input class="input search-box" placeholder="Cari proyek atau klien..." value="${esc(uiFilters.projects)}" data-filter="projects">
        <select class="input" style="max-width:190px" data-filter-select="projectsStatus">
          ${['Semua', 'Perencanaan', 'Berjalan', 'Selesai', 'Tertunda'].map((s) => `<option ${st === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="table-wrap">
        ${
          list.length
            ? `<table>
                <thead>
                  <tr>
                    <th>Nama Proyek</th>
                    <th>Klien</th>
                    <th class="text-right">Nilai Kontrak</th>
                    <th>Tenggat</th>
                    <th>Progres</th>
                    <th>Status</th>
                    <th class="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  ${list
                    .map(
                      (p) => `
                        <tr>
                          <td>
                            <div class="cell-title">${esc(p.name)}</div>
                            ${p.notes ? `<div class="cell-sub">${esc(p.notes)}</div>` : ''}
                          </td>
                          <td>${esc(p.clientName || '-')}</td>
                          <td class="text-right fw-600">${rupiah(p.value)}</td>
                          <td>${formatDate(p.deadline)}</td>
                          <td>
                            <div class="flex" style="gap:8px;flex-wrap:nowrap">
                              <div class="progress ${Number(p.progress) >= 100 ? 'done' : ''}"><span style="width:${Math.min(100, Math.max(0, Number(p.progress) || 0))}%"></span></div>
                              <small class="fw-600">${Number(p.progress) || 0}%</small>
                            </div>
                          </td>
                          <td>${statusBadge(p.status)}</td>
                          <td class="text-right">
                            <button class="btn btn-secondary btn-sm" data-action="edit-project" data-id="${esc(p.id)}">Edit</button>
                            <button class="btn btn-danger btn-sm" data-action="del-project" data-id="${esc(p.id)}">Hapus</button>
                          </td>
                        </tr>
                      `
                    )
                    .join('')}
                </tbody>
              </table>`
            : `<div class="empty"><b>Tidak ada proyek ditemukan</b>Mulai dengan menambahkan proyek baru.</div>`
        }
      </div>
    `;
  }

  function renderQuotes() {
    const q = uiFilters.quotes.trim().toLowerCase();
    const list = state.quotes.filter(
      (item) =>
        !q ||
        item.number.toLowerCase().includes(q) ||
        item.clientName.toLowerCase().includes(q)
    );
    return `
      <div class="page-head">
        <p>Susun penawaran harga dengan kalkulasi subtotal dan PPN otomatis, siap dicetak.</p>
        <button class="btn btn-primary" data-action="new-quote">+ Buat Penawaran</button>
      </div>
      <div class="toolbar">
        <input class="input search-box" placeholder="Cari nomor penawaran atau klien..." value="${esc(uiFilters.quotes)}" data-filter="quotes">
      </div>
      <div class="table-wrap">
        ${
          list.length
            ? `<table>
                <thead>
                  <tr>
                    <th>Nomor</th>
                    <th>Tanggal</th>
                    <th>Klien</th>
                    <th class="text-right">Total (incl. PPN)</th>
                    <th>Status</th>
                    <th class="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  ${list
                    .map((qt) => {
                      const tot = calcQuoteTotals(qt);
                      return `
                        <tr>
                          <td class="cell-title">${esc(qt.number)}</td>
                          <td>${formatDate(qt.date)}</td>
                          <td>
                            <div>${esc(qt.clientName)}</div>
                            <div class="cell-sub">${(qt.items || []).length} item</div>
                          </td>
                          <td class="text-right fw-700">${rupiah(tot.total)}</td>
                          <td>${statusBadge(qt.status)}</td>
                          <td class="text-right">
                            <button class="btn btn-secondary btn-sm" data-action="preview-quote" data-id="${esc(qt.id)}">Cetak</button>
                            <button class="btn btn-secondary btn-sm" data-action="edit-quote" data-id="${esc(qt.id)}">Edit</button>
                            <button class="btn btn-danger btn-sm" data-action="del-quote" data-id="${esc(qt.id)}">Hapus</button>
                          </td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>`
            : `<div class="empty"><b>Belum ada penawaran</b>Buat penawaran pertama Anda untuk dikirim ke klien.</div>`
        }
      </div>
    `;
  }

  function renderInventory() {
    const q = uiFilters.inventory.trim().toLowerCase();
    const list = state.inventory.filter(
      (i) =>
        !q ||
        i.name.toLowerCase().includes(q) ||
        i.sku.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    );
    const totalAsset = state.inventory.reduce(
      (s, i) => s + (Number(i.stock) || 0) * (Number(i.price) || 0),
      0
    );
    const lowCount = state.inventory.filter((i) => Number(i.stock) <= Number(i.minStock)).length;

    return `
      <div class="page-head">
        <p>Total nilai aset stok: <b>${rupiah(totalAsset)}</b> · <span class="${lowCount > 0 ? 'text-danger fw-600' : 'text-success fw-600'}">${lowCount} item perlu restok</span></p>
        <button class="btn btn-primary" data-action="new-inventory">+ Tambah Barang</button>
      </div>
      <div class="toolbar">
        <input class="input search-box" placeholder="Cari SKU, nama barang, atau kategori..." value="${esc(uiFilters.inventory)}" data-filter="inventory">
      </div>
      <div class="table-wrap">
        ${
          list.length
            ? `<table>
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Nama Barang</th>
                    <th>Kategori</th>
                    <th>Lokasi</th>
                    <th class="text-right">Harga Satuan</th>
                    <th>Stok</th>
                    <th class="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  ${list
                    .map((i) => {
                      const isLow = Number(i.stock) <= Number(i.minStock);
                      return `
                        <tr>
                          <td class="cell-sub fw-600">${esc(i.sku)}</td>
                          <td class="cell-title">${esc(i.name)}</td>
                          <td><span class="badge badge-slate">${esc(i.category)}</span></td>
                          <td>${esc(i.location || '-')}</td>
                          <td class="text-right">${rupiah(i.price)}</td>
                          <td>
                            <div class="flex" style="gap:6px;flex-wrap:nowrap">
                              <button class="btn btn-secondary btn-sm btn-icon" data-action="stock-dec" data-id="${esc(i.id)}">−</button>
                              <span class="badge ${isLow ? 'badge-red' : 'badge-green'}">${Number(i.stock)}</span>
                              <button class="btn btn-secondary btn-sm btn-icon" data-action="stock-inc" data-id="${esc(i.id)}">+</button>
                            </div>
                          </td>
                          <td class="text-right">
                            <button class="btn btn-secondary btn-sm" data-action="edit-inventory" data-id="${esc(i.id)}">Edit</button>
                            <button class="btn btn-danger btn-sm" data-action="del-inventory" data-id="${esc(i.id)}">Hapus</button>
                          </td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>`
            : `<div class="empty"><b>Inventaris tidak ditemukan</b>Tambahkan perangkat atau barang baru ke gudang.</div>`
        }
      </div>
    `;
  }

  function renderFinance() {
    const fin = calcFinanceSummary();
    const q = uiFilters.finance.trim().toLowerCase();
    const tp = uiFilters.financeType;
    const list = [...state.finance]
      .filter((t) => {
        const matchQ =
          !q ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          (t.reference || '').toLowerCase().includes(q);
        const matchT = tp === 'Semua' || t.type === tp;
        return matchQ && matchT;
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    return `
      <div class="grid grid-3 mb-16">
        <div class="kpi green">
          <div class="label">Total Pemasukan</div>
          <div class="value">${rupiah(fin.income)}</div>
        </div>
        <div class="kpi red">
          <div class="label">Total Pengeluaran</div>
          <div class="value">${rupiah(fin.expense)}</div>
        </div>
        <div class="kpi">
          <div class="label">Saldo Bersih</div>
          <div class="value ${fin.net < 0 ? 'text-danger' : ''}">${rupiah(fin.net)}</div>
        </div>
      </div>

      <div class="page-head">
        <p>Pencatatan kas masuk dan kas keluar operasional perusahaan.</p>
        <div class="flex">
          <button class="btn btn-success" data-action="new-finance-in">+ Pemasukan</button>
          <button class="btn btn-danger" data-action="new-finance-out">− Pengeluaran</button>
        </div>
      </div>

      <div class="toolbar">
        <input class="input search-box" placeholder="Cari deskripsi, kategori, atau referensi..." value="${esc(uiFilters.finance)}" data-filter="finance">
        <select class="input" style="max-width:170px" data-filter-select="financeType">
          <option value="Semua" ${tp === 'Semua' ? 'selected' : ''}>Semua Jenis</option>
          <option value="income" ${tp === 'income' ? 'selected' : ''}>Pemasukan</option>
          <option value="expense" ${tp === 'expense' ? 'selected' : ''}>Pengeluaran</option>
        </select>
      </div>

      <div class="table-wrap">
        ${
          list.length
            ? `<table>
                <thead>
                  <tr>
                    <th>Tanggal</th>
                    <th>Deskripsi</th>
                    <th>Kategori</th>
                    <th>Jenis</th>
                    <th class="text-right">Nominal</th>
                    <th class="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  ${list
                    .map(
                      (t) => `
                        <tr>
                          <td>${formatDate(t.date)}</td>
                          <td>
                            <div class="cell-title">${esc(t.description)}</div>
                            ${t.reference ? `<div class="cell-sub">${esc(t.reference)}</div>` : ''}
                          </td>
                          <td><span class="badge badge-slate">${esc(t.category)}</span></td>
                          <td>${t.type === 'income' ? '<span class="badge badge-green">Masuk</span>' : '<span class="badge badge-red">Keluar</span>'}</td>
                          <td class="text-right fw-700 ${t.type === 'income' ? 'text-success' : 'text-danger'}">
                            ${t.type === 'income' ? '+' : '-'}${rupiah(t.amount)}
                          </td>
                          <td class="text-right">
                            <button class="btn btn-secondary btn-sm" data-action="edit-finance" data-id="${esc(t.id)}">Edit</button>
                            <button class="btn btn-danger btn-sm" data-action="del-finance" data-id="${esc(t.id)}">Hapus</button>
                          </td>
                        </tr>
                      `
                    )
                    .join('')}
                </tbody>
              </table>`
            : `<div class="empty"><b>Tidak ada transaksi</b>Catat pemasukan atau pengeluaran baru.</div>`
        }
      </div>
    `;
  }

  function renderReports() {
    const fin = calcFinanceSummary();
    const months = getMonthlyChartData();
    const projStatuses = ['Perencanaan', 'Berjalan', 'Selesai', 'Tertunda'];
    const totalStockVal = state.inventory.reduce(
      (s, i) => s + (Number(i.stock) || 0) * (Number(i.price) || 0),
      0
    );
    const totalQuotesVal = state.quotes.reduce((s, qt) => s + calcQuoteTotals(qt).total, 0);

    return `
      <div class="page-head">
        <p>Laporan ringkas performa bisnis <b>${esc(state.profile.name)}</b>.</p>
        <div class="flex no-print">
          <button class="btn btn-secondary" data-action="export-finance-csv">⤓ Ekspor Keuangan CSV</button>
          <button class="btn btn-primary" data-action="print-page">⎙ Cetak Laporan</button>
        </div>
      </div>

      <div class="grid grid-4">
        <div class="kpi green">
          <div class="label">Total Pendapatan</div>
          <div class="value">${rupiah(fin.income)}</div>
        </div>
        <div class="kpi red">
          <div class="label">Total Biaya</div>
          <div class="value">${rupiah(fin.expense)}</div>
        </div>
        <div class="kpi">
          <div class="label">Laba Bersih</div>
          <div class="value">${rupiah(fin.net)}</div>
        </div>
        <div class="kpi cyan">
          <div class="label">Nilai Aset Stok</div>
          <div class="value">${rupiah(totalStockVal)}</div>
        </div>
      </div>

      <div class="grid grid-main mt-16">
        <div class="card">
          <div class="card-head">
            <h2>Grafik Arus Kas 6 Bulan</h2>
            <div class="legend">
              <span><i style="background:#2563eb"></i>Masuk</span>
              <span><i style="background:#e11d48"></i>Keluar</span>
            </div>
          </div>
          ${renderBarChartHtml(months)}
        </div>

        <div class="card">
          <div class="card-head"><h2>Ringkasan Proyek & Penawaran</h2></div>
          <div class="info-list">
            ${projStatuses
              .map((st) => {
                const items = state.projects.filter((p) => p.status === st);
                const val = items.reduce((s, p) => s + (Number(p.value) || 0), 0);
                return `
                  <div class="info-row">
                    <span>${statusBadge(st)} &nbsp; ${items.length} proyek</span>
                    <b>${rupiah(val)}</b>
                  </div>
                `;
              })
              .join('')}
            <div class="info-row">
              <span>Total Penawaran (${state.quotes.length})</span>
              <b>${rupiah(totalQuotesVal)}</b>
            </div>
          </div>
        </div>
      </div>

      <div class="card mt-16">
        <div class="card-head"><h2>Rekap Keuangan Bulanan</h2></div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Bulan</th>
                <th class="text-right">Pemasukan</th>
                <th class="text-right">Pengeluaran</th>
                <th class="text-right">Selisih Bersih</th>
              </tr>
            </thead>
            <tbody>
              ${months
                .map((m) => {
                  const diff = m.in - m.out;
                  return `
                    <tr>
                      <td class="cell-title">${esc(m.label)} (${esc(m.key)})</td>
                      <td class="text-right text-success">${rupiah(m.in)}</td>
                      <td class="text-right text-danger">${rupiah(m.out)}</td>
                      <td class="text-right fw-700 ${diff < 0 ? 'text-danger' : 'text-success'}">${rupiah(diff)}</td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderSettings() {
    const s = state.settings;
    return `
      <div class="grid grid-main">
        <div class="card">
          <div class="card-head">
            <div>
              <h2>Preferensi Workspace</h2>
              <small>Perubahan langsung tampil di header dan penawaran baru</small>
            </div>
          </div>
          <form id="settingsForm">
            <div class="form-grid">
              <div class="form-group">
                <label>Nama Pengguna (Topbar)</label>
                <input class="input" name="ownerName" value="${esc(s.ownerName)}" required>
              </div>
              <div class="form-group">
                <label>Peran / Jabatan</label>
                <input class="input" name="ownerRole" value="${esc(s.ownerRole)}" required>
              </div>
              <div class="form-group">
                <label>Inisial Avatar (2 huruf)</label>
                <input class="input" name="ownerInitials" maxlength="2" value="${esc(s.ownerInitials)}" required>
              </div>
              <div class="form-group">
                <label>Prefix Nomor Penawaran</label>
                <input class="input" name="quotePrefix" value="${esc(s.quotePrefix)}" required>
              </div>
              <div class="form-group">
                <label>Tarif PPN Default (%)</label>
                <input class="input" type="number" min="0" max="100" name="defaultTaxPct" value="${esc(s.defaultTaxPct)}">
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">Simpan Pengaturan</button>
            </div>
          </form>
        </div>

        <div class="card">
          <div class="card-head">
            <div>
              <h2>Cadangan & Data Lokal</h2>
              <small>Semua data tersimpan di <code>localStorage</code> browser ini</small>
            </div>
          </div>
          <div class="info-list mb-16">
            <div class="info-row"><span>Kunci Penyimpanan</span><b><code>${STORAGE_KEY}</code></b></div>
            <div class="info-row"><span>Total Entitas</span><b>${state.clients.length} klien · ${state.projects.length} proyek · ${state.finance.length} transaksi</b></div>
          </div>
          <div class="grid" style="gap:10px">
            <button class="btn btn-secondary" data-action="export-json">⤓ Download Backup JSON</button>
            <label class="btn btn-secondary" style="cursor:pointer">
              ⤒ Import Backup JSON
              <input type="file" id="importJsonInput" accept="application/json" style="display:none">
            </label>
            <button class="btn btn-secondary" data-action="reset-seed">↺ Reset ke Data Contoh</button>
            <button class="btn btn-danger" data-action="clear-all">✕ Kosongkan Semua Data</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderPage() {
    const content = $('#content');
    const renderers = {
      dashboard: renderDashboard,
      profile: renderProfile,
      services: renderServices,
      portfolio: renderPortfolio,
      clients: renderClients,
      projects: renderProjects,
      quotes: renderQuotes,
      inventory: renderInventory,
      finance: renderFinance,
      reports: renderReports,
      settings: renderSettings,
    };
    content.innerHTML = (renderers[currentPage] || renderDashboard)();
    syncTopbar();
  }

  /* ==================== MODAL FORMS ==================== */

  function openProfileModal() {
    const p = state.profile;
    openModal(
      'Edit Company Profile',
      `<form id="profileForm">
        <div class="form-grid">
          <div class="form-group">
            <label>Nama Perusahaan</label>
            <input class="input" name="name" value="${esc(p.name)}" required>
          </div>
          <div class="form-group">
            <label>Tahun Berdiri</label>
            <input class="input" name="established" value="${esc(p.established)}">
          </div>
          <div class="form-group full">
            <label>Tagline</label>
            <input class="input" name="tagline" value="${esc(p.tagline)}">
          </div>
          <div class="form-group full">
            <label>Bidang / Sektor</label>
            <input class="input" name="sector" value="${esc(p.sector)}">
          </div>
          <div class="form-group full">
            <label>Deskripsi Perusahaan</label>
            <textarea class="input" name="description">${esc(p.description)}</textarea>
          </div>
          <div class="form-group">
            <label>Visi</label>
            <textarea class="input" name="vision">${esc(p.vision)}</textarea>
          </div>
          <div class="form-group">
            <label>Misi</label>
            <textarea class="input" name="mission">${esc(p.mission)}</textarea>
          </div>
          <div class="form-group full">
            <label>Alamat</label>
            <input class="input" name="address" value="${esc(p.address)}">
          </div>
          <div class="form-group">
            <label>Telepon / WA</label>
            <input class="input" name="phone" value="${esc(p.phone)}">
          </div>
          <div class="form-group">
            <label>Email</label>
            <input class="input" type="email" name="email" value="${esc(p.email)}">
          </div>
          <div class="form-group">
            <label>Website</label>
            <input class="input" name="website" value="${esc(p.website)}">
          </div>
          <div class="form-group">
            <label>NPWP</label>
            <input class="input" name="npwp" value="${esc(p.npwp)}">
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-primary">Simpan Perubahan</button>
        </div>
      </form>`,
      true
    );
  }

  function openServiceModal(item = null) {
    openModal(
      item ? 'Edit Layanan' : 'Tambah Layanan Baru',
      `<form id="serviceForm" data-id="${item ? esc(item.id) : ''}">
        <div class="form-grid">
          <div class="form-group full">
            <label>Nama Layanan</label>
            <input class="input" name="name" value="${esc(item?.name || '')}" required>
          </div>
          <div class="form-group">
            <label>Kategori</label>
            <input class="input" name="category" value="${esc(item?.category || 'Jaringan')}" required>
          </div>
          <div class="form-group">
            <label>Satuan</label>
            <input class="input" name="unit" value="${esc(item?.unit || 'paket')}" required>
          </div>
          <div class="form-group full">
            <label>Estimasi Harga (Rp)</label>
            <input class="input" type="number" min="0" name="price" value="${esc(item?.price ?? 0)}" required>
          </div>
          <div class="form-group full">
            <label>Deskripsi</label>
            <textarea class="input" name="description">${esc(item?.description || '')}</textarea>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-primary">Simpan</button>
        </div>
      </form>`
    );
  }

  function openPortfolioModal(item = null) {
    openModal(
      item ? 'Edit Portfolio' : 'Tambah Portfolio',
      `<form id="portfolioForm" data-id="${item ? esc(item.id) : ''}">
        <div class="form-grid">
          <div class="form-group full">
            <label>Judul Proyek</label>
            <input class="input" name="title" value="${esc(item?.title || '')}" required>
          </div>
          <div class="form-group">
            <label>Nama Klien</label>
            <input class="input" name="client" value="${esc(item?.client || '')}" required>
          </div>
          <div class="form-group">
            <label>Kategori</label>
            <input class="input" name="category" value="${esc(item?.category || 'Jaringan')}" required>
          </div>
          <div class="form-group">
            <label>Tahun</label>
            <input class="input" name="year" value="${esc(item?.year || new Date().getFullYear())}" required>
          </div>
          <div class="form-group full">
            <label>Ringkasan Pekerjaan</label>
            <textarea class="input" name="summary">${esc(item?.summary || '')}</textarea>
          </div>
          <div class="form-group full">
            <label>Hasil / Dampak</label>
            <input class="input" name="impact" value="${esc(item?.impact || '')}">
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-primary">Simpan</button>
        </div>
      </form>`
    );
  }

  function openClientModal(item = null) {
    openModal(
      item ? 'Edit Pelanggan' : 'Tambah Pelanggan',
      `<form id="clientForm" data-id="${item ? esc(item.id) : ''}">
        <div class="form-grid">
          <div class="form-group full">
            <label>Nama Perusahaan / Instansi</label>
            <input class="input" name="name" value="${esc(item?.name || '')}" required>
          </div>
          <div class="form-group">
            <label>Nama PIC</label>
            <input class="input" name="pic" value="${esc(item?.pic || '')}">
          </div>
          <div class="form-group">
            <label>Status</label>
            <select class="input" name="status">
              ${['Aktif', 'Prospek', 'Nonaktif'].map((s) => `<option ${item?.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Telepon / WA</label>
            <input class="input" name="phone" value="${esc(item?.phone || '')}">
          </div>
          <div class="form-group">
            <label>Email</label>
            <input class="input" type="email" name="email" value="${esc(item?.email || '')}">
          </div>
          <div class="form-group full">
            <label>Alamat</label>
            <input class="input" name="address" value="${esc(item?.address || '')}">
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-primary">Simpan</button>
        </div>
      </form>`
    );
  }

  function openProjectModal(item = null) {
    const clientOptions = state.clients
      .map((c) => `<option value="${esc(c.name)}" ${item?.clientName === c.name ? 'selected' : ''}>${esc(c.name)}</option>`)
      .join('');
    openModal(
      item ? 'Edit Proyek' : 'Tambah Proyek',
      `<form id="projectForm" data-id="${item ? esc(item.id) : ''}">
        <div class="form-grid">
          <div class="form-group full">
            <label>Nama Proyek</label>
            <input class="input" name="name" value="${esc(item?.name || '')}" required>
          </div>
          <div class="form-group">
            <label>Klien</label>
            <input class="input" name="clientName" list="clientDatalist" value="${esc(item?.clientName || '')}" required>
            <datalist id="clientDatalist">${clientOptions}</datalist>
          </div>
          <div class="form-group">
            <label>Nilai Kontrak (Rp)</label>
            <input class="input" type="number" min="0" name="value" value="${esc(item?.value ?? 0)}" required>
          </div>
          <div class="form-group">
            <label>Tenggat Waktu</label>
            <input class="input" type="date" name="deadline" value="${esc(item?.deadline || todayISO())}">
          </div>
          <div class="form-group">
            <label>Status</label>
            <select class="input" name="status">
              ${['Perencanaan', 'Berjalan', 'Selesai', 'Tertunda'].map((s) => `<option ${item?.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="form-group full">
            <label>Progres (%): <b id="progLabel">${esc(item?.progress ?? 0)}%</b></label>
            <input class="input" type="range" min="0" max="100" name="progress" value="${esc(item?.progress ?? 0)}" style="padding:0;border:0;box-shadow:none">
          </div>
          <div class="form-group full">
            <label>Catatan</label>
            <textarea class="input" name="notes">${esc(item?.notes || '')}</textarea>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-primary">Simpan</button>
        </div>
      </form>`
    );
  }

  function nextQuoteNumber() {
    const year = new Date().getFullYear();
    const prefix = `${state.settings.quotePrefix || 'CN-QT'}-${year}-`;
    const nums = state.quotes
      .map((q) => (q.number.startsWith(prefix) ? parseInt(q.number.slice(prefix.length), 10) : 0))
      .filter((n) => !Number.isNaN(n));
    const next = (nums.length ? Math.max(...nums) : 0) + 1;
    return prefix + String(next).padStart(3, '0');
  }

  function quoteItemRowHtml(it = { name: '', qty: 1, price: 0 }) {
    return `
      <div class="quote-item-row">
        <input class="input q-name" placeholder="Nama item / jasa" value="${esc(it.name)}" required>
        <input class="input q-qty" type="number" min="1" value="${esc(it.qty)}" required>
        <input class="input q-price" type="number" min="0" value="${esc(it.price)}" placeholder="Harga satuan" required>
        <button type="button" class="btn btn-danger btn-sm btn-icon" data-remove-qitem title="Hapus baris">✕</button>
      </div>
    `;
  }

  function refreshQuoteSummary() {
    const rows = $$('#quoteItems .quote-item-row');
    const items = rows.map((r) => ({
      qty: Number($('.q-qty', r).value) || 0,
      price: Number($('.q-price', r).value) || 0,
    }));
    const taxPct = Number($('#quoteForm input[name="taxPct"]').value) || 0;
    const tot = calcQuoteTotals({ items, taxPct });
    $('#qSub').textContent = rupiah(tot.subtotal);
    $('#qTax').textContent = rupiah(tot.tax);
    $('#qGrand').textContent = rupiah(tot.total);
  }

  function openQuoteModal(item = null) {
    const clientOptions = state.clients
      .map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`)
      .join('');
    const items = item?.items?.length ? item.items : [{ name: '', qty: 1, price: 0 }];
    openModal(
      item ? `Edit Penawaran (${item.number})` : 'Buat Penawaran Baru',
      `<form id="quoteForm" data-id="${item ? esc(item.id) : ''}">
        <div class="form-grid">
          <div class="form-group">
            <label>Nomor Penawaran</label>
            <input class="input" name="number" value="${esc(item?.number || nextQuoteNumber())}" required>
          </div>
          <div class="form-group">
            <label>Tanggal</label>
            <input class="input" type="date" name="date" value="${esc(item?.date || todayISO())}" required>
          </div>
          <div class="form-group">
            <label>Nama Klien</label>
            <input class="input" name="clientName" list="qClientList" value="${esc(item?.clientName || '')}" required>
            <datalist id="qClientList">${clientOptions}</datalist>
          </div>
          <div class="form-group">
            <label>Status</label>
            <select class="input" name="status">
              ${['Draft', 'Terkirim', 'Disetujui', 'Ditolak'].map((s) => `<option ${item?.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="form-group full">
            <div class="flex-between mb-12">
              <label style="margin:0">Daftar Item Penawaran</label>
              <button type="button" class="btn btn-secondary btn-sm" id="addQuoteItemBtn">+ Tambah Item</button>
            </div>
            <div class="quote-items" id="quoteItems">
              ${items.map(quoteItemRowHtml).join('')}
            </div>
          </div>
          <div class="form-group">
            <label>PPN (%)</label>
            <input class="input" type="number" min="0" max="100" name="taxPct" value="${esc(item?.taxPct ?? state.settings.defaultTaxPct ?? 11)}">
          </div>
          <div class="form-group">
            <label>Catatan</label>
            <input class="input" name="notes" value="${esc(item?.notes || 'Harga berlaku 14 hari kalender.')}">
          </div>
        </div>
        <div class="quote-summary">
          <div><span>Subtotal</span><b id="qSub">Rp 0</b></div>
          <div><span>PPN</span><b id="qTax">Rp 0</b></div>
          <div class="grand"><span>Total Akhir</span><span id="qGrand">Rp 0</span></div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-primary">Simpan Penawaran</button>
        </div>
      </form>`,
      true
    );
    refreshQuoteSummary();
  }

  function openQuotePreview(q) {
    const tot = calcQuoteTotals(q);
    openModal(
      `Preview Penawaran — ${q.number}`,
      `<div class="print-doc">
        <div class="print-doc-head">
          <div>
            <h2 style="margin:0;color:var(--navy)">${esc(state.profile.name)}</h2>
            <div class="cell-sub">${esc(state.profile.address)}</div>
            <div class="cell-sub">${esc(state.profile.phone)} · ${esc(state.profile.email)}</div>
          </div>
          <div class="text-right">
            <div class="eyebrow">SURAT PENAWARAN HARGA</div>
            <h3 style="margin:4px 0">${esc(q.number)}</h3>
            <div class="cell-sub">Tanggal: ${formatDate(q.date)}</div>
            <div class="mt-16">${statusBadge(q.status)}</div>
          </div>
        </div>
        <div style="margin-bottom:14px">
          <div class="cell-sub">Kepada Yth.</div>
          <b style="font-size:15px">${esc(q.clientName)}</b>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Deskripsi Item</th>
                <th class="text-right">Qty</th>
                <th class="text-right">Harga Satuan</th>
                <th class="text-right">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              ${(q.items || [])
                .map(
                  (it) => `
                    <tr>
                      <td>${esc(it.name)}</td>
                      <td class="text-right">${Number(it.qty) || 0}</td>
                      <td class="text-right">${rupiah(it.price)}</td>
                      <td class="text-right fw-600">${rupiah((Number(it.qty) || 0) * (Number(it.price) || 0))}</td>
                    </tr>
                  `
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <div class="quote-summary" style="max-width:320px;margin-left:auto">
          <div><span>Subtotal</span><b>${rupiah(tot.subtotal)}</b></div>
          <div><span>PPN (${tot.taxPct}%)</span><b>${rupiah(tot.tax)}</b></div>
          <div class="grand"><span>Total</span><span>${rupiah(tot.total)}</span></div>
        </div>
        ${q.notes ? `<p class="cell-sub" style="margin-top:14px"><b>Catatan:</b> ${esc(q.notes)}</p>` : ''}
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" data-close-modal>Tutup</button>
        <button type="button" class="btn btn-primary" data-action="print-page">⎙ Cetak / Simpan PDF</button>
      </div>`,
      true
    );
  }

  function openInventoryModal(item = null) {
    openModal(
      item ? 'Edit Barang Inventaris' : 'Tambah Barang Inventaris',
      `<form id="inventoryForm" data-id="${item ? esc(item.id) : ''}">
        <div class="form-grid">
          <div class="form-group">
            <label>Kode SKU</label>
            <input class="input" name="sku" value="${esc(item?.sku || '')}" placeholder="Misal: NET-SW-08" required>
          </div>
          <div class="form-group">
            <label>Kategori</label>
            <input class="input" name="category" value="${esc(item?.category || 'Jaringan')}" required>
          </div>
          <div class="form-group full">
            <label>Nama Barang</label>
            <input class="input" name="name" value="${esc(item?.name || '')}" required>
          </div>
          <div class="form-group">
            <label>Stok Saat Ini</label>
            <input class="input" type="number" min="0" name="stock" value="${esc(item?.stock ?? 0)}" required>
          </div>
          <div class="form-group">
            <label>Batas Stok Minimum</label>
            <input class="input" type="number" min="0" name="minStock" value="${esc(item?.minStock ?? 2)}" required>
          </div>
          <div class="form-group">
            <label>Harga Beli Satuan (Rp)</label>
            <input class="input" type="number" min="0" name="price" value="${esc(item?.price ?? 0)}" required>
          </div>
          <div class="form-group">
            <label>Lokasi Rak / Gudang</label>
            <input class="input" name="location" value="${esc(item?.location || 'Rak A-1')}">
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-primary">Simpan</button>
        </div>
      </form>`
    );
  }

  function openFinanceModal(item = null, presetType = 'income') {
    const type = item?.type || presetType;
    openModal(
      item ? 'Edit Transaksi' : type === 'income' ? 'Catat Pemasukan' : 'Catat Pengeluaran',
      `<form id="financeForm" data-id="${item ? esc(item.id) : ''}">
        <div class="form-grid">
          <div class="form-group">
            <label>Jenis Transaksi</label>
            <select class="input" name="type">
              <option value="income" ${type === 'income' ? 'selected' : ''}>Pemasukan</option>
              <option value="expense" ${type === 'expense' ? 'selected' : ''}>Pengeluaran</option>
            </select>
          </div>
          <div class="form-group">
            <label>Tanggal</label>
            <input class="input" type="date" name="date" value="${esc(item?.date || todayISO())}" required>
          </div>
          <div class="form-group">
            <label>Kategori</label>
            <input class="input" name="category" value="${esc(item?.category || (type === 'income' ? 'Proyek' : 'Operasional'))}" required>
          </div>
          <div class="form-group">
            <label>Nominal (Rp)</label>
            <input class="input" type="number" min="1" name="amount" value="${esc(item?.amount ?? '')}" required>
          </div>
          <div class="form-group full">
            <label>Deskripsi</label>
            <input class="input" name="description" value="${esc(item?.description || '')}" required>
          </div>
          <div class="form-group full">
            <label>Referensi / Klien / Vendor</label>
            <input class="input" name="reference" value="${esc(item?.reference || '')}">
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-primary">Simpan</button>
        </div>
      </form>`
    );
  }

  /* ==================== EXPORT HELPERS ==================== */

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportFinanceCSV() {
    const header = ['Tanggal', 'Jenis', 'Kategori', 'Deskripsi', 'Referensi', 'Nominal'];
    const rows = state.finance.map((t) => [
      t.date,
      t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
      t.category,
      `"${String(t.description).replace(/"/g, '""')}"`,
      `"${String(t.reference || '').replace(/"/g, '""')}"`,
      t.amount,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    downloadFile(`keuangan-corenetwork-${todayISO()}.csv`, csv, 'text/csv;charset=utf-8;');
    toast('CSV keuangan berhasil diunduh.');
  }

  /* ==================== EVENT DELEGATION ==================== */

  document.addEventListener('click', (e) => {
    // Nav items
    const navBtn = e.target.closest('.nav-item');
    if (navBtn && navBtn.dataset.page) {
      navigate(navBtn.dataset.page);
      return;
    }

    // Internal nav links inside cards
    const navLink = e.target.closest('[data-nav]');
    if (navLink) {
      navigate(navLink.dataset.nav);
      return;
    }

    // Close modal
    if (e.target.closest('[data-close-modal]') || e.target.id === 'modalBackdrop') {
      closeModal();
      return;
    }

    // Add quote line item
    if (e.target.id === 'addQuoteItemBtn') {
      $('#quoteItems').insertAdjacentHTML('beforeend', quoteItemRowHtml());
      return;
    }

    // Remove quote line item
    const remQ = e.target.closest('[data-remove-qitem]');
    if (remQ) {
      const container = $('#quoteItems');
      if (container.children.length > 1) {
        remQ.closest('.quote-item-row').remove();
        refreshQuoteSummary();
      } else {
        toast('Minimal harus ada 1 item penawaran.', true);
      }
      return;
    }

    // Actions
    const actEl = e.target.closest('[data-action]');
    if (!actEl) return;
    const action = actEl.dataset.action;
    const id = actEl.dataset.id;

    switch (action) {
      case 'edit-profile': openProfileModal(); break;
      case 'new-service': openServiceModal(); break;
      case 'edit-service': openServiceModal(state.services.find((x) => x.id === id)); break;
      case 'del-service':
        if (confirm('Hapus layanan ini?')) {
          state.services = state.services.filter((x) => x.id !== id);
          saveState(); renderPage(); toast('Layanan dihapus.');
        }
        break;

      case 'new-portfolio': openPortfolioModal(); break;
      case 'edit-portfolio': openPortfolioModal(state.portfolio.find((x) => x.id === id)); break;
      case 'del-portfolio':
        if (confirm('Hapus item portfolio ini?')) {
          state.portfolio = state.portfolio.filter((x) => x.id !== id);
          saveState(); renderPage(); toast('Portfolio dihapus.');
        }
        break;

      case 'new-client': openClientModal(); break;
      case 'edit-client': openClientModal(state.clients.find((x) => x.id === id)); break;
      case 'del-client':
        if (confirm('Hapus pelanggan ini?')) {
          state.clients = state.clients.filter((x) => x.id !== id);
          saveState(); renderPage(); toast('Pelanggan dihapus.');
        }
        break;

      case 'new-project': openProjectModal(); break;
      case 'edit-project': openProjectModal(state.projects.find((x) => x.id === id)); break;
      case 'del-project':
        if (confirm('Hapus proyek ini?')) {
          state.projects = state.projects.filter((x) => x.id !== id);
          saveState(); renderPage(); toast('Proyek dihapus.');
        }
        break;

      case 'new-quote': openQuoteModal(); break;
      case 'edit-quote': openQuoteModal(state.quotes.find((x) => x.id === id)); break;
      case 'preview-quote': {
        const qt = state.quotes.find((x) => x.id === id);
        if (qt) openQuotePreview(qt);
        break;
      }
      case 'del-quote':
        if (confirm('Hapus penawaran ini?')) {
          state.quotes = state.quotes.filter((x) => x.id !== id);
          saveState(); renderPage(); toast('Penawaran dihapus.');
        }
        break;

      case 'new-inventory': openInventoryModal(); break;
      case 'edit-inventory': openInventoryModal(state.inventory.find((x) => x.id === id)); break;
      case 'del-inventory':
        if (confirm('Hapus barang dari inventaris?')) {
          state.inventory = state.inventory.filter((x) => x.id !== id);
          saveState(); renderPage(); toast('Barang dihapus.');
        }
        break;
      case 'stock-inc': {
        const it = state.inventory.find((x) => x.id === id);
        if (it) { it.stock = Number(it.stock) + 1; saveState(); renderPage(); }
        break;
      }
      case 'stock-dec': {
        const it = state.inventory.find((x) => x.id === id);
        if (it && Number(it.stock) > 0) { it.stock = Number(it.stock) - 1; saveState(); renderPage(); }
        break;
      }

      case 'new-finance-in': openFinanceModal(null, 'income'); break;
      case 'new-finance-out': openFinanceModal(null, 'expense'); break;
      case 'edit-finance': openFinanceModal(state.finance.find((x) => x.id === id)); break;
      case 'del-finance':
        if (confirm('Hapus transaksi ini?')) {
          state.finance = state.finance.filter((x) => x.id !== id);
          saveState(); renderPage(); toast('Transaksi dihapus.');
        }
        break;

      case 'export-finance-csv': exportFinanceCSV(); break;
      case 'print-page': window.print(); break;
      case 'export-json':
        downloadFile(
          `backup-corenetwork-${todayISO()}.json`,
          JSON.stringify(state, null, 2),
          'application/json'
        );
        toast('Backup JSON berhasil diunduh.');
        break;
      case 'reset-seed':
        if (confirm('Reset seluruh data ke contoh awal? Perubahan Anda saat ini akan digantikan.')) {
          state = seedData();
          saveState();
          renderPage();
          toast('Data dikembalikan ke contoh awal.');
        }
        break;
      case 'clear-all':
        if (confirm('Kosongkan semua data pelanggan, proyek, penawaran, inventaris, layanan, portfolio, dan keuangan?')) {
          state.services = [];
          state.portfolio = [];
          state.clients = [];
          state.projects = [];
          state.quotes = [];
          state.inventory = [];
          state.finance = [];
          saveState();
          renderPage();
          toast('Semua data operasional dikosongkan.');
        }
        break;
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-filter]')) {
      const key = e.target.dataset.filter;
      uiFilters[key] = e.target.value;
      const pos = e.target.selectionStart;
      renderPage();
      const ref = $(`[data-filter="${key}"]`);
      if (ref) {
        ref.focus();
        try { ref.setSelectionRange(pos, pos); } catch {}
      }
      return;
    }
    if (e.target.matches('#projectForm input[name="progress"]')) {
      $('#progLabel').textContent = `${e.target.value}%`;
      return;
    }
    if (e.target.closest('#quoteForm') && (e.target.matches('.q-qty, .q-price') || e.target.name === 'taxPct')) {
      refreshQuoteSummary();
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-filter-select]')) {
      uiFilters[e.target.dataset.filterSelect] = e.target.value;
      renderPage();
      return;
    }
    if (e.target.id === 'importJsonInput') {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const base = seedData();
          state = {
            profile: { ...base.profile, ...(parsed.profile || {}) },
            settings: { ...base.settings, ...(parsed.settings || {}) },
            services: Array.isArray(parsed.services) ? parsed.services : [],
            portfolio: Array.isArray(parsed.portfolio) ? parsed.portfolio : [],
            clients: Array.isArray(parsed.clients) ? parsed.clients : [],
            projects: Array.isArray(parsed.projects) ? parsed.projects : [],
            quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
            inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
            finance: Array.isArray(parsed.finance) ? parsed.finance : [],
          };
          saveState();
          renderPage();
          toast('Backup JSON berhasil diimpor.');
        } catch {
          toast('File JSON tidak valid.', true);
        }
      };
      reader.readAsText(file);
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    e.preventDefault();
    const fd = new FormData(form);
    const id = form.dataset.id;

    if (form.id === 'profileForm') {
      Object.assign(state.profile, Object.fromEntries(fd.entries()));
      saveState(); closeModal(); renderPage(); toast('Company Profile diperbarui.');
      return;
    }

    if (form.id === 'settingsForm') {
      state.settings = {
        ownerName: fd.get('ownerName').trim(),
        ownerRole: fd.get('ownerRole').trim(),
        ownerInitials: fd.get('ownerInitials').trim().toUpperCase().slice(0, 2),
        quotePrefix: fd.get('quotePrefix').trim().toUpperCase(),
        defaultTaxPct: Number(fd.get('defaultTaxPct')) || 0,
      };
      saveState(); syncTopbar(); toast('Pengaturan disimpan.');
      return;
    }

    if (form.id === 'serviceForm') {
      const data = {
        id: id || uid('srv'),
        name: fd.get('name').trim(),
        category: fd.get('category').trim(),
        unit: fd.get('unit').trim(),
        price: Number(fd.get('price')) || 0,
        description: fd.get('description').trim(),
      };
      if (id) state.services = state.services.map((x) => (x.id === id ? data : x));
      else state.services.unshift(data);
      saveState(); closeModal(); renderPage(); toast('Layanan disimpan.');
      return;
    }

    if (form.id === 'portfolioForm') {
      const data = {
        id: id || uid('ptf'),
        title: fd.get('title').trim(),
        client: fd.get('client').trim(),
        category: fd.get('category').trim(),
        year: fd.get('year').trim(),
        summary: fd.get('summary').trim(),
        impact: fd.get('impact').trim(),
      };
      if (id) state.portfolio = state.portfolio.map((x) => (x.id === id ? data : x));
      else state.portfolio.unshift(data);
      saveState(); closeModal(); renderPage(); toast('Portfolio disimpan.');
      return;
    }

    if (form.id === 'clientForm') {
      const data = {
        id: id || uid('cli'),
        name: fd.get('name').trim(),
        pic: fd.get('pic').trim(),
        status: fd.get('status'),
        phone: fd.get('phone').trim(),
        email: fd.get('email').trim(),
        address: fd.get('address').trim(),
      };
      if (id) state.clients = state.clients.map((x) => (x.id === id ? data : x));
      else state.clients.unshift(data);
      saveState(); closeModal(); renderPage(); toast('Pelanggan disimpan.');
      return;
    }

    if (form.id === 'projectForm') {
      const progress = Math.min(100, Math.max(0, Number(fd.get('progress')) || 0));
      const status = fd.get('status');
      const data = {
        id: id || uid('prj'),
        name: fd.get('name').trim(),
        clientName: fd.get('clientName').trim(),
        value: Number(fd.get('value')) || 0,
        deadline: fd.get('deadline'),
        status,
        progress: status === 'Selesai' ? 100 : progress,
        notes: fd.get('notes').trim(),
      };
      if (id) state.projects = state.projects.map((x) => (x.id === id ? data : x));
      else state.projects.unshift(data);
      saveState(); closeModal(); renderPage(); toast('Proyek disimpan.');
      return;
    }

    if (form.id === 'quoteForm') {
      const items = $$('#quoteItems .quote-item-row').map((r) => ({
        name: $('.q-name', r).value.trim(),
        qty: Math.max(1, Number($('.q-qty', r).value) || 1),
        price: Math.max(0, Number($('.q-price', r).value) || 0),
      }));
      const data = {
        id: id || uid('qt'),
        number: fd.get('number').trim(),
        date: fd.get('date'),
        clientName: fd.get('clientName').trim(),
        status: fd.get('status'),
        taxPct: Number(fd.get('taxPct')) || 0,
        notes: fd.get('notes').trim(),
        items,
      };
      if (id) state.quotes = state.quotes.map((x) => (x.id === id ? data : x));
      else state.quotes.unshift(data);
      saveState(); closeModal(); renderPage(); toast('Penawaran disimpan.');
      return;
    }

    if (form.id === 'inventoryForm') {
      const data = {
        id: id || uid('inv'),
        sku: fd.get('sku').trim(),
        category: fd.get('category').trim(),
        name: fd.get('name').trim(),
        stock: Math.max(0, Number(fd.get('stock')) || 0),
        minStock: Math.max(0, Number(fd.get('minStock')) || 0),
        price: Math.max(0, Number(fd.get('price')) || 0),
        location: fd.get('location').trim(),
      };
      if (id) state.inventory = state.inventory.map((x) => (x.id === id ? data : x));
      else state.inventory.unshift(data);
      saveState(); closeModal(); renderPage(); toast('Barang inventaris disimpan.');
      return;
    }

    if (form.id === 'financeForm') {
      const data = {
        id: id || uid('fin'),
        type: fd.get('type'),
        date: fd.get('date'),
        category: fd.get('category').trim(),
        amount: Math.max(0, Number(fd.get('amount')) || 0),
        description: fd.get('description').trim(),
        reference: fd.get('reference').trim(),
      };
      if (id) state.finance = state.finance.map((x) => (x.id === id ? data : x));
      else state.finance.unshift(data);
      saveState(); closeModal(); renderPage(); toast('Transaksi disimpan.');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Mobile sidebar toggle
  function initMobileSidebar() {
    const hamb = $('#hamb');
    const sidebar = $('#sidebar');
    let overlay = $('#sidebarOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'sidebarOverlay';
      overlay.className = 'sidebar-overlay';
      document.body.appendChild(overlay);
    }
    if (hamb) {
      hamb.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
      });
    }
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    });
  }

  // Boot
  initMobileSidebar();
  syncTopbar();
  renderPage();
})();
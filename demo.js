(() => {
  const STORAGE_KEY = "mahasiswa_crud_demo_v1";

  const SEED_STUDENTS = [
    { id: 1, nim: "23001", nama: "Budi Santoso", jurusan: "Teknik Informatika", fakultas: "Fakultas Ilmu Komputer", semester: 4, kota: "Semarang", ipk: 3.68 },
    { id: 2, nim: "23002", nama: "Dewi Anggraini", jurusan: "Sistem Informasi", fakultas: "Fakultas Ilmu Komputer", semester: 4, kota: "Yogyakarta", ipk: 3.84 },
    { id: 3, nim: "23003", nama: "Adi Wijaya", jurusan: "Teknik Komputer", fakultas: "Fakultas Teknik", semester: 6, kota: "Surabaya", ipk: 3.21 },
    { id: 4, nim: "23004", nama: "Putri Lestari", jurusan: "Manajemen", fakultas: "Fakultas Ekonomi & Bisnis", semester: 4, kota: "Bandung", ipk: 3.55 },
    { id: 5, nim: "23005", nama: "Rizky Hidayat", jurusan: "Sistem Informasi", fakultas: "Fakultas Ilmu Komputer", semester: 2, kota: "Semarang", ipk: 3.42 },
    { id: 6, nim: "24011", nama: "Nadia Kusuma", jurusan: "Teknik Informatika", fakultas: "Fakultas Ilmu Komputer", semester: 2, kota: "Solo", ipk: 3.91 },
    { id: 7, nim: "22018", nama: "Farhan Maulana", jurusan: "Akuntansi", fakultas: "Fakultas Ekonomi & Bisnis", semester: 8, kota: "Jakarta", ipk: 2.89 },
    { id: 8, nim: "23027", nama: "Siti Rahmawati", jurusan: "Teknik Industri", fakultas: "Fakultas Teknik", semester: 6, kota: "Malang", ipk: 3.47 },
    { id: 9, nim: "24034", nama: "Dimas Pratama", jurusan: "Sistem Informasi", fakultas: "Fakultas Ilmu Komputer", semester: 2, kota: "Semarang", ipk: 3.74 },
    { id: 10, nim: "22042", nama: "Anisa Fitriani", jurusan: "Manajemen", fakultas: "Fakultas Ekonomi & Bisnis", semester: 8, kota: "Bekasi", ipk: 3.62 }
  ];

  function loadStudents() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(SEED_STUDENTS);
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : structuredClone(SEED_STUDENTS);
    } catch {
      return structuredClone(SEED_STUDENTS);
    }
  }

  let students = loadStudents();
  let searchTimer = null;
  let pendingDeleteId = null;

  function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function populateFacultyOptions() {
    const select = document.getElementById("filterFaculty");
    const current = select.value;
    const faculties = [...new Set(students.map((s) => s.fakultas))].sort();
    select.innerHTML = `<option value="all">Semua Fakultas</option>` + faculties.map((f) => `<option value="${escapeHtml(f)}">${escapeHtml(f)}</option>`).join("");
    if (faculties.includes(current)) select.value = current;
  }

  function getFilteredStudents() {
    const q = document.getElementById("liveSearch").value.trim().toLowerCase();
    const faculty = document.getElementById("filterFaculty").value;
    const semBand = document.getElementById("filterSemester").value;
    const gpaBand = document.getElementById("filterGpa").value;

    return students
      .filter((s) => {
        if (q) {
          const hay = `${s.nim} ${s.nama} ${s.jurusan} ${s.fakultas} ${s.kota}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (faculty !== "all" && s.fakultas !== faculty) return false;
        if (semBand !== "all") {
          const [minS, maxS] = semBand.split("-").map(Number);
          if (s.semester < minS || s.semester > maxS) return false;
        }
        if (gpaBand === "high" && s.ipk < 3.5) return false;
        if (gpaBand === "mid" && (s.ipk < 3.0 || s.ipk >= 3.5)) return false;
        if (gpaBand === "low" && s.ipk >= 3.0) return false;
        return true;
      })
      .sort((a, b) => a.nama.localeCompare(b.nama, "id"));
  }

  function render() {
    populateFacultyOptions();
    const list = getFilteredStudents();

    document.getElementById("kpiTotal").textContent = list.length;
    document.getElementById("kpiFilteredMeta").textContent =
      list.length === students.length ? `Total ${students.length} data tersimpan` : `Tersaring dari ${students.length} mahasiswa`;

    const avgGpa = list.length ? list.reduce((sum, s) => sum + Number(s.ipk), 0) / list.length : 0;
    document.getElementById("kpiAvgGpa").textContent = avgGpa.toFixed(2);
    document.getElementById("kpiCumLaude").textContent = list.filter((s) => s.ipk >= 3.5).length;
    document.getElementById("kpiMajors").textContent = new Set(list.map((s) => s.jurusan)).size;
    document.getElementById("resultCountLabel").textContent = `Menampilkan ${list.length} dari ${students.length} mahasiswa`;

    const tbody = document.getElementById("studentTableBody");
    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:28px;">Tidak ada data mahasiswa yang sesuai dengan filter pencarian.</td></tr>`;
      return;
    }

    tbody.innerHTML = list
      .map((s) => {
        const gpaClass = s.ipk >= 3.5 ? "gpa-high" : s.ipk >= 3.0 ? "gpa-mid" : "gpa-low";
        return `
          <tr>
            <td class="mono"><strong>${escapeHtml(s.nim)}</strong></td>
            <td><strong>${escapeHtml(s.nama)}</strong></td>
            <td>
              <div>${escapeHtml(s.jurusan)}</div>
              <div style="font-size:12px;color:#64748b;">${escapeHtml(s.fakultas)}</div>
            </td>
            <td>Semester ${s.semester}</td>
            <td>${escapeHtml(s.kota)}</td>
            <td><span class="gpa-pill ${gpaClass}">${Number(s.ipk).toFixed(2)}</span></td>
            <td class="text-right no-print">
              <div class="row-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-edit="${s.id}">Edit</button>
                <button type="button" class="btn btn-danger-soft btn-sm" data-delete="${s.id}">Hapus</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function triggerDebouncedSearch() {
    const indicator = document.getElementById("searchStatus");
    indicator.hidden = false;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      indicator.hidden = true;
      render();
    }, 120);
  }

  function openStudentModal(student = null) {
    document.getElementById("studentModalTitle").textContent = student ? "Edit Data Mahasiswa" : "Tambah Mahasiswa Baru";
    document.getElementById("editId").value = student ? String(student.id) : "";
    document.getElementById("inputNim").value = student ? student.nim : "";
    document.getElementById("inputNama").value = student ? student.nama : "";
    document.getElementById("inputFakultas").value = student ? student.fakultas : "Fakultas Ilmu Komputer";
    document.getElementById("inputJurusan").value = student ? student.jurusan : "";
    document.getElementById("inputSemester").value = student ? student.semester : 4;
    document.getElementById("inputKota").value = student ? student.kota : "";
    document.getElementById("inputIpk").value = student ? Number(student.ipk).toFixed(2) : "3.50";
    document.getElementById("studentModal").hidden = false;
  }

  function closeStudentModal() {
    document.getElementById("studentModal").hidden = true;
  }

  function exportCsv() {
    const list = getFilteredStudents();
    const header = ["NIM", "Nama Lengkap", "Program Studi", "Fakultas", "Semester", "Kota Asal", "IPK"];
    const rows = list.map((s) => [s.nim, s.nama, s.jurusan, s.fakultas, s.semester, s.kota, Number(s.ipk).toFixed(2)]);
    const csvLines = [header, ...rows]
      .map((cols) => cols.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csvLines], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data-mahasiswa-kampus.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Berhasil mengunduh ${list.length} baris ke CSV Excel.`);
  }

  function printPdfView() {
    const list = getFilteredStudents();
    const now = new Date().toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" });
    document.getElementById("printMetaLine").textContent = `Dicetak pada ${now} · Total ${list.length} mahasiswa`;
    window.print();
  }

  // Bind events
  document.getElementById("liveSearch").addEventListener("input", triggerDebouncedSearch);
  document.getElementById("filterFaculty").addEventListener("change", render);
  document.getElementById("filterSemester").addEventListener("change", render);
  document.getElementById("filterGpa").addEventListener("change", render);

  document.getElementById("btnClearFilters").addEventListener("click", () => {
    document.getElementById("liveSearch").value = "";
    document.getElementById("filterFaculty").value = "all";
    document.getElementById("filterSemester").value = "all";
    document.getElementById("filterGpa").value = "all";
    render();
  });

  document.getElementById("btnAddStudent").addEventListener("click", () => openStudentModal(null));
  document.getElementById("btnCloseModal").addEventListener("click", closeStudentModal);
  document.getElementById("btnCancelModal").addEventListener("click", closeStudentModal);

  document.getElementById("studentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("editId").value;
    const payload = {
      nim: document.getElementById("inputNim").value.trim(),
      nama: document.getElementById("inputNama").value.trim(),
      fakultas: document.getElementById("inputFakultas").value,
      jurusan: document.getElementById("inputJurusan").value.trim(),
      semester: Math.max(1, Math.min(14, Number(document.getElementById("inputSemester").value) || 1)),
      kota: document.getElementById("inputKota").value.trim(),
      ipk: Math.max(0, Math.min(4, Number(document.getElementById("inputIpk").value) || 0))
    };

    if (editId) {
      const idx = students.findIndex((s) => s.id === Number(editId));
      if (idx !== -1) students[idx] = { ...students[idx], ...payload };
      showToast(`Data ${payload.nama} diperbarui.`);
    } else {
      const nextId = students.reduce((m, s) => Math.max(m, s.id), 0) + 1;
      students.unshift({ id: nextId, ...payload });
      showToast(`Mahasiswa ${payload.nama} ditambahkan.`);
    }

    saveStudents();
    closeStudentModal();
    render();
  });

  document.getElementById("studentTableBody").addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit]");
    if (editBtn) {
      const target = students.find((s) => s.id === Number(editBtn.dataset.edit));
      if (target) openStudentModal(target);
      return;
    }

    const delBtn = e.target.closest("[data-delete]");
    if (delBtn) {
      const target = students.find((s) => s.id === Number(delBtn.dataset.delete));
      if (!target) return;
      pendingDeleteId = target.id;
      document.getElementById("deleteTargetName").textContent = `${target.nama} (${target.nim})`;
      document.getElementById("deleteModal").hidden = false;
    }
  });

  function closeDeleteModal() {
    pendingDeleteId = null;
    document.getElementById("deleteModal").hidden = true;
  }

  document.getElementById("btnCloseDelete").addEventListener("click", closeDeleteModal);
  document.getElementById("btnCancelDelete").addEventListener("click", closeDeleteModal);
  document.getElementById("btnConfirmDelete").addEventListener("click", () => {
    if (pendingDeleteId !== null) {
      students = students.filter((s) => s.id !== pendingDeleteId);
      saveStudents();
      showToast("Data mahasiswa berhasil dihapus.");
      render();
    }
    closeDeleteModal();
  });

  document.getElementById("btnReset").addEventListener("click", () => {
    students = structuredClone(SEED_STUDENTS);
    saveStudents();
    document.getElementById("btnClearFilters").click();
    showToast("Data mahasiswa dikembalikan ke seed awal.");
  });

  document.getElementById("btnExportCsv").addEventListener("click", exportCsv);
  document.getElementById("btnPrintPdf").addEventListener("click", printPdfView);

  render();
})();

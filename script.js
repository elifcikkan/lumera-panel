// 15 PERSONEL + KİŞİ KARTI
let employees = [
    {
        id: 1,
        name: "Ayşe Yılmaz",
        homeTown: "Ankara",
        birthDate: "1992-03-15",
        phone: "05xx 111 22 33",
        emergencyContactName: "Fatma Yılmaz (Anne)",
        emergencyContactPhone: "05xx 444 55 66",
        department: "Bireysel Bankacılık",
        title: "Müşteri Temsilcisi",
        todayWorkHours: 8,
        todayRevenue: 18500,
        callMinutes: 220,
        callsCount: 28,
        surveySent: 15,
        surveyCompleted: 9,
        tasks: [
            "10 yeni bireysel kredi başvurusu aldı",
            "5 müşteriye kredi kartı ürünü sattı",
            "3 müşteriyi dijital bankacılığa yönlendirdi"
        ]
    },
    {
        id: 2,
        name: "Mehmet Demir",
        homeTown: "İzmir",
        birthDate: "1988-11-02",
        phone: "05xx 222 33 44",
        emergencyContactName: "Ayşe Demir (Eş)",
        emergencyContactPhone: "05xx 777 88 99",
        department: "Ticari Bankacılık",
        title: "Portföy Yöneticisi",
        todayWorkHours: 9,
        todayRevenue: 42000,
        callMinutes: 180,
        callsCount: 16,
        surveySent: 10,
        surveyCompleted: 7,
        tasks: [
            "2 firma ile kredi yapılandırma toplantısı yaptı",
            "3 firmaya POS çözümleri sattı"
        ]
    },
    {
        id: 3,
        name: "Zeynep Kaya",
        homeTown: "Bursa",
        birthDate: "1995-06-20",
        phone: "05xx 333 44 55",
        emergencyContactName: "Ali Kaya (Baba)",
        emergencyContactPhone: "05xx 999 00 11",
        department: "Çağrı Merkezi",
        title: "Kıdemli Temsilci",
        todayWorkHours: 7.5,
        todayRevenue: 9500,
        callMinutes: 260,
        callsCount: 40,
        surveySent: 25,
        surveyCompleted: 18,
        tasks: [
            "40 müşteri çağrısı karşıladı",
            "Memnuniyet aramaları yaptı"
        ]
    },
    {
        id: 4,
        name: "Burak Şahin",
        homeTown: "Konya",
        birthDate: "1990-01-05",
        phone: "05xx 444 55 66",
        emergencyContactName: "Merve Şahin (Eş)",
        emergencyContactPhone: "05xx 222 11 00",
        department: "Bireysel Bankacılık",
        title: "Kredi Uzmanı",
        todayWorkHours: 8,
        todayRevenue: 20000,
        callMinutes: 140,
        callsCount: 20,
        surveySent: 12,
        surveyCompleted: 8,
        tasks: [
            "8 kredi başvurusu değerlendirdi",
            "4 ipotekli konut kredisi görüşmesi yaptı"
        ]
    },
    {
        id: 5,
        name: "Elif Acar",
        homeTown: "İstanbul",
        birthDate: "1994-09-10",
        phone: "05xx 555 66 77",
        emergencyContactName: "Sevgi Acar (Anne)",
        emergencyContactPhone: "05xx 888 77 66",
        department: "Ticari Bankacılık",
        title: "Müşteri Temsilcisi",
        todayWorkHours: 9,
        todayRevenue: 31000,
        callMinutes: 210,
        callsCount: 27,
        surveySent: 14,
        surveyCompleted: 10,
        tasks: [
            "5 ticari müşteriye kredi limit güncellemesi yaptı"
        ]
    },
    {
        id: 6,
        name: "Yunus Doğan",
        homeTown: "Gaziantep",
        birthDate: "1993-04-08",
        phone: "05xx 666 77 88",
        emergencyContactName: "Mustafa Doğan (Baba)",
        emergencyContactPhone: "05xx 111 00 22",
        department: "Çağrı Merkezi",
        title: "Çağrı Temsilcisi",
        todayWorkHours: 7,
        todayRevenue: 6000,
        callMinutes: 230,
        callsCount: 35,
        surveySent: 20,
        surveyCompleted: 12,
        tasks: [
            "Bankacılık ürünleri hakkında bilgi verdi"
        ]
    },
    {
        id: 7,
        name: "Hatice Çetin",
        homeTown: "Kayseri",
        birthDate: "1987-07-18",
        phone: "05xx 777 88 99",
        emergencyContactName: "Ahmet Çetin (Eş)",
        emergencyContactPhone: "05xx 333 22 11",
        department: "Operasyon",
        title: "Operasyon Uzmanı",
        todayWorkHours: 8,
        todayRevenue: 0,
        callMinutes: 60,
        callsCount: 10,
        surveySent: 0,
        surveyCompleted: 0,
        tasks: [
            "Dosya kontrolü yaptı",
            "Müşteri belgelerini doğruladı"
        ]
    },
    {
        id: 8,
        name: "Kemal Karaca",
        homeTown: "Antalya",
        birthDate: "1991-12-03",
        phone: "05xx 888 99 00",
        emergencyContactName: "Zehra Karaca (Anne)",
        emergencyContactPhone: "05xx 444 33 22",
        department: "Bireysel Bankacılık",
        title: "Müşteri Temsilcisi",
        todayWorkHours: 8,
        todayRevenue: 15000,
        callMinutes: 175,
        callsCount: 22,
        surveySent: 11,
        surveyCompleted: 7,
        tasks: [
            "Kredi kartı başvuruları aldı"
        ]
    },
    {
        id: 9,
        name: "Melisa Öz",
        homeTown: "Eskişehir",
        birthDate: "1996-05-27",
        phone: "05xx 999 00 11",
        emergencyContactName: "Nihat Öz (Baba)",
        emergencyContactPhone: "05xx 111 22 33",
        department: "Ticari Bankacılık",
        title: "Portföy Asistanı",
        todayWorkHours: 8,
        todayRevenue: 24000,
        callMinutes: 155,
        callsCount: 18,
        surveySent: 9,
        surveyCompleted: 6,
        tasks: [
            "Müşteri raporları hazırladı"
        ]
    },
    {
        id: 10,
        name: "Cem Arslan",
        homeTown: "Trabzon",
        birthDate: "1992-02-09",
        phone: "05xx 000 11 22",
        emergencyContactName: "Mehmet Arslan (Baba)",
        emergencyContactPhone: "05xx 555 44 33",
        department: "Çağrı Merkezi",
        title: "Çağrı Temsilcisi",
        todayWorkHours: 7,
        todayRevenue: 5000,
        callMinutes: 210,
        callsCount: 32,
        surveySent: 14,
        surveyCompleted: 9,
        tasks: [
            "Banka kartı sorunlarına destek verdi"
        ]
    },
    {
        id: 11,
        name: "Seda Var",
        homeTown: "Adana",
        birthDate: "1989-10-30",
        phone: "05xx 123 45 67",
        emergencyContactName: "Murat Var (Eş)",
        emergencyContactPhone: "05xx 765 43 21",
        department: "Bireysel Bankacılık",
        title: "Kıdemli Temsilci",
        todayWorkHours: 9,
        todayRevenue: 27500,
        callMinutes: 190,
        callsCount: 24,
        surveySent: 13,
        surveyCompleted: 10,
        tasks: [
            "5 müşteriye yatırım hesabı açtı"
        ]
    },
    {
        id: 12,
        name: "Gökhan İşler",
        homeTown: "Samsun",
        birthDate: "1986-08-14",
        phone: "05xx 234 56 78",
        emergencyContactName: "Zeynep İşler (Eş)",
        emergencyContactPhone: "05xx 876 54 32",
        department: "Ticari Bankacılık",
        title: "Kredi Analisti",
        todayWorkHours: 8,
        todayRevenue: 33000,
        callMinutes: 100,
        callsCount: 12,
        surveySent: 6,
        surveyCompleted: 4,
        tasks: [
            "Ticari kredi risk analizleri yaptı"
        ]
    },
    {
        id: 13,
        name: "Pelin Güneş",
        homeTown: "Mersin",
        birthDate: "1993-01-22",
        phone: "05xx 345 67 89",
        emergencyContactName: "Ayhan Güneş (Baba)",
        emergencyContactPhone: "05xx 987 65 43",
        department: "Operasyon",
        title: "Operasyon Asistanı",
        todayWorkHours: 8,
        todayRevenue: 0,
        callMinutes: 90,
        callsCount: 15,
        surveySent: 0,
        surveyCompleted: 0,
        tasks: [
            "Evrak giriş-çıkış işlemlerini gerçekleştirdi"
        ]
    },
    {
        id: 14,
        name: "Ahmet Er",
        homeTown: "Şanlıurfa",
        birthDate: "1991-04-11",
        phone: "05xx 456 78 90",
        emergencyContactName: "Emine Er (Anne)",
        emergencyContactPhone: "05xx 222 33 44",
        department: "Çağrı Merkezi",
        title: "Kıdemli Temsilci",
        todayWorkHours: 8,
        todayRevenue: 8000,
        callMinutes: 260,
        callsCount: 42,
        surveySent: 30,
        surveyCompleted: 20,
        tasks: [
            "Çağrı şikayet çözüm süreçlerini yönetti"
        ]
    },
    {
        id: 15,
        name: "Selin Korkmaz",
        homeTown: "Ankara",
        birthDate: "1990-12-01",
        phone: "05xx 567 89 01",
        emergencyContactName: "Hakan Korkmaz (Eş)",
        emergencyContactPhone: "05xx 333 44 55",
        department: "Bireysel Bankacılık",
        title: "Yatırım Danışmanı",
        todayWorkHours: 9,
        todayRevenue: 52000,
        callMinutes: 130,
        callsCount: 14,
        surveySent: 8,
        surveyCompleted: 6,
        tasks: [
            "Müşterilere yatırım fonu önerileri sundu"
        ]
    }
];

let selectedEmployeeId = null;

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    populateDepartmentFilter();
    renderEmployeeTable();
    renderSummaryCards();
    renderReports();
    initDepartmentFilter();
    initAddEmployeeForm();
    initOnlineSearch(); 
    initBackButton(); 


});

// MENÜ
function initNavigation() {
    const buttons = document.querySelectorAll(".nav-btn");
    const panels = document.querySelectorAll(".panel");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const targetId = btn.getAttribute("data-target");
            panels.forEach(panel => {
                panel.classList.toggle("active", panel.id === targetId);
            });
        });
    });
}

// DEPARTMAN FİLTRESİ SEÇENEKLERİ
function populateDepartmentFilter() {
    const select = document.getElementById("departmentFilter");
    const currentValue = select.value || "all";

    select.innerHTML = '<option value="all">Tümü</option>';

    const depts = [...new Set(employees.map(e => e.department))].sort();
    depts.forEach(dep => {
        const opt = document.createElement("option");
        opt.value = dep;
        opt.textContent = dep;
        select.appendChild(opt);
    });

    select.value = currentValue;
}

// PERSONEL TABLOSU
function renderEmployeeTable() {
    const tbody = document.getElementById("employeeTableBody");
    const deptFilter = document.getElementById("departmentFilter").value;
    tbody.innerHTML = "";

    const filtered = employees.filter(emp => {
        if (deptFilter === "all" || !deptFilter) return true;
        return emp.department === deptFilter;
    });

    filtered.forEach(emp => {
        const tr = document.createElement("tr");
        tr.dataset.id = emp.id;

        tr.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.department}</td>
            <td>${emp.title}</td>
            <td>${(emp.todayRevenue || 0).toLocaleString("tr-TR")}</td>
            <td>${emp.callMinutes || 0}</td>
            <td>${emp.surveySent || 0}</td>
            <td>${emp.surveyCompleted || 0}</td>
        `;

        tr.addEventListener("click", () => {
            selectEmployee(emp.id);
        });

        tbody.appendChild(tr);
    });
}

// PERSONEL DETAY + KİŞİ KARTI
function selectEmployee(id) {
    selectedEmployeeId = id;

    document.querySelectorAll("#employeeTableBody tr").forEach(tr => {
        tr.classList.toggle("selected", Number(tr.dataset.id) === id);
    });

    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    document.getElementById("noSelectionMessage").style.display = "none";
    const container = document.getElementById("employeeDetailContainer");
    container.classList.remove("hidden");

    // performans
    document.getElementById("detailName").textContent = emp.name;
    document.getElementById("detailTitle").textContent = emp.title;
    document.getElementById("detailDepartment").textContent = emp.department;
    document.getElementById("detailDepartmentTag").textContent = emp.department;
    document.getElementById("detailWorkHours").textContent = (emp.todayWorkHours || 0) + " saat";
    document.getElementById("detailRevenue").textContent = (emp.todayRevenue || 0).toLocaleString("tr-TR") + " ₺";
    document.getElementById("detailCallMinutes").textContent = (emp.callMinutes || 0) + " dk";
    document.getElementById("detailSurveySent").textContent = (emp.surveySent || 0) + " adet";
    document.getElementById("detailSurveyCompleted").textContent = (emp.surveyCompleted || 0) + " adet";

    const ul = document.getElementById("detailTasks");
    ul.innerHTML = "";
    (emp.tasks && emp.tasks.length ? emp.tasks : ["Bu personel için görev bilgisi girilmedi."])
        .forEach(t => {
            const li = document.createElement("li");
            li.textContent = t;
            ul.appendChild(li);
        });

    // kişi kartı
    document.getElementById("cardName").textContent = emp.name;
    document.getElementById("cardHomeTown").textContent = emp.homeTown || "-";
    document.getElementById("cardBirthDate").textContent = emp.birthDate ? formatDate(emp.birthDate) : "-";
    document.getElementById("cardPhone").textContent = emp.phone || "-";
    document.getElementById("cardEmergencyName").textContent = emp.emergencyContactName || "-";
    document.getElementById("cardEmergencyPhone").textContent = emp.emergencyContactPhone || "-";

   
}

// TARİH FORMATLAMA
function formatDate(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    const gun = String(d.getDate()).padStart(2, "0");
    const ay = String(d.getMonth() + 1).padStart(2, "0");
    const yil = d.getFullYear();
    return `${gun}.${ay}.${yil}`;
}

// ÖZET KARTLAR
function renderSummaryCards() {
    const totalEmployees = employees.length;
    const totalRevenue = employees.reduce((sum, e) => sum + (e.todayRevenue || 0), 0);
    const totalCallMinutes = employees.reduce((sum, e) => sum + (e.callMinutes || 0), 0);
    const totalSurveySent = employees.reduce((sum, e) => sum + (e.surveySent || 0), 0);
    const totalSurveyCompleted = employees.reduce((sum, e) => sum + (e.surveyCompleted || 0), 0);

    const surveyRate = totalSurveySent === 0
        ? 0
        : (totalSurveyCompleted / totalSurveySent) * 100;

    document.getElementById("summaryTotalEmployees").textContent = totalEmployees;
    document.getElementById("summaryTotalRevenue").textContent = totalRevenue.toLocaleString("tr-TR");
    document.getElementById("summaryTotalCallMinutes").textContent = totalCallMinutes;
    document.getElementById("summarySurveyRate").textContent = surveyRate.toFixed(1) + " %";
}

// RAPOR TABLOSU
function renderReports() {
    const tbody = document.getElementById("reportTableBody");
    tbody.innerHTML = "";

    employees.forEach(emp => {
        const avgCallDuration = emp.callsCount === 0
            ? 0
            : (emp.callMinutes / emp.callsCount);

        const avgRevenuePerCustomer = emp.callsCount === 0
            ? 0
            : (emp.todayRevenue / emp.callsCount);

        const surveyRate = emp.surveySent === 0
            ? 0
            : (emp.surveyCompleted / emp.surveySent) * 100;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${emp.name}</td>
            <td>${avgCallDuration.toFixed(1)}</td>
            <td>${avgRevenuePerCustomer.toFixed(0)}</td>
            <td>${surveyRate.toFixed(1)}</td>
        `;
        tbody.appendChild(tr);
    });
}

// DEPARTMAN FİLTRESİ DEĞİŞİNCE
function initDepartmentFilter() {
    const select = document.getElementById("departmentFilter");
    select.addEventListener("change", () => {
        renderEmployeeTable();
    });
}

// YENİ PERSONEL EKLEME
function initAddEmployeeForm() {
    const form = document.getElementById("addEmployeeForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("empName").value.trim();
        const homeTown = document.getElementById("empHomeTown").value.trim();
        const birthDate = document.getElementById("empBirthDate").value;
        const phone = document.getElementById("empPhone").value.trim();
        const emergencyName = document.getElementById("empEmergencyName").value.trim();
        const emergencyPhone = document.getElementById("empEmergencyPhone").value.trim();

        const department = document.getElementById("empDepartment").value.trim();
        const title = document.getElementById("empTitle").value.trim();

        const workHours = parseFloat(document.getElementById("empWorkHours").value) || 0;
        const revenue = parseFloat(document.getElementById("empRevenue").value) || 0;
        const callMinutes = parseInt(document.getElementById("empCallMinutes").value) || 0;
        const callsCount = parseInt(document.getElementById("empCallsCount").value) || 0;
        const surveySent = parseInt(document.getElementById("empSurveySent").value) || 0;
        const surveyCompleted = parseInt(document.getElementById("empSurveyCompleted").value) || 0;

        if (!name || !homeTown || !birthDate || !phone || !emergencyName || !emergencyPhone || !department || !title) {
            alert("Lütfen tüm zorunlu alanları doldur.");
            return;
        }

        const newId = employees.length ? Math.max(...employees.map(e => e.id)) + 1 : 1;

        const newEmp = {
            id: newId,
            name,
            homeTown,
            birthDate,
            phone,
            emergencyContactName: emergencyName,
            emergencyContactPhone: emergencyPhone,
            department,
            title,
            todayWorkHours: workHours,
            todayRevenue: revenue,
            callMinutes,
            callsCount,
            surveySent,
            surveyCompleted,
            tasks: [
                "Yeni eklenen personel. Görev detayları henüz girilmedi."
            ]
        };

        employees.push(newEmp);

        populateDepartmentFilter();
        renderEmployeeTable();
        renderSummaryCards();
        renderReports();

        form.reset();
    });
}

// ÇEVRİMİÇİ ARAMA KUTUSU
function initOnlineSearch() {
    const searchInput = document.querySelector(".online-search input");
    const items = document.querySelectorAll(".online-item");

    if (!searchInput) return;

    searchInput.addEventListener("input", () => {
        const value = searchInput.value.toLowerCase().trim();

        items.forEach(item => {
            const name = item.querySelector(".online-name")?.textContent.toLowerCase() || "";
            const role = item.querySelector(".online-role")?.textContent.toLowerCase() || "";

            if (!value || name.includes(value) || role.includes(value)) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }
        });
    });
}

function selectEmployee(id) {
    selectedEmployeeId = id;

    // tablodaki seçili satırı işaretle
    document.querySelectorAll("#employeeTableBody tr").forEach(tr => {
        tr.classList.toggle("selected", Number(tr.dataset.id) === id);
    });

    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    document.getElementById("noSelectionMessage").style.display = "none";
    const container = document.getElementById("employeeDetailContainer");
    container.classList.remove("hidden");

    // performans
    document.getElementById("detailName").textContent = emp.name;
    document.getElementById("detailTitle").textContent = emp.title;
    document.getElementById("detailDepartment").textContent = emp.department;
    document.getElementById("detailDepartmentTag").textContent = emp.department;
    document.getElementById("detailWorkHours").textContent = (emp.todayWorkHours || 0) + " saat";
    document.getElementById("detailRevenue").textContent = (emp.todayRevenue || 0).toLocaleString("tr-TR") + " ₺";
    document.getElementById("detailCallMinutes").textContent = (emp.callMinutes || 0) + " dk";
    document.getElementById("detailSurveySent").textContent = (emp.surveySent || 0) + " adet";
    document.getElementById("detailSurveyCompleted").textContent = (emp.surveyCompleted || 0) + " adet";

    // görev listesi – sadece personel detay kartındaki UL'yi hedefliyoruz
    const detailContainer = document.getElementById("employeeDetailContainer");
    const ul = detailContainer.querySelector("ul");
    ul.innerHTML = "";
    (emp.tasks && emp.tasks.length ? emp.tasks : ["Bu personel için görev bilgisi girilmedi."])
        .forEach(t => {
            const li = document.createElement("li");
            li.textContent = t;
            ul.appendChild(li);
        });

    // kişi kartı
    document.getElementById("cardName").textContent = emp.name;
    document.getElementById("cardHomeTown").textContent = emp.homeTown || "-";
    document.getElementById("cardBirthDate").textContent = emp.birthDate ? formatDate(emp.birthDate) : "-";
    document.getElementById("cardPhone").textContent = emp.phone || "-";
    document.getElementById("cardEmergencyName").textContent = emp.emergencyContactName || "-";
    document.getElementById("cardEmergencyPhone").textContent = emp.emergencyContactPhone || "-";

    // sekme değiştir: sol menüde "Personel Listesi" seçili kalsın
    const listBtn = document.querySelector('.nav-btn[data-target="employee-list"]');
    if (listBtn) {
        document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));
        listBtn.classList.add("active");
    }

    // içerikte sadece detay panelini göster
    document.querySelectorAll(".panel").forEach(panel => panel.classList.remove("active"));
    document.getElementById("employee-detail").classList.add("active");
}

// PERSONEL DETAYINDAN PERSONEL LİSTESİNE GERİ DÖNÜŞ
function initBackButton() {
    const backBtn = document.getElementById("backToEmployeeList");
    if (!backBtn) return;

    backBtn.addEventListener("click", () => {
        // Tüm panelleri pasif yap
        document.querySelectorAll(".panel").forEach(panel => panel.classList.remove("active"));

        // Personel Listesi panelini aktif yap
        const listPanel = document.getElementById("employee-list");
        if (listPanel) {
            listPanel.classList.add("active");
        }

        // Sol menüde "Personel Listesi" butonunu aktif göster
        const listBtn = document.querySelector('.nav-btn[data-target="employee-list"]');
        if (listBtn) {
            document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));
            listBtn.classList.add("active");
        }
    });
}

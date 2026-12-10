// Load translations
const translations = {
    "en": {
        greeting: "👋 Hey there!",
        name: "I'm <span>Demir Ege Baykal</span>",
        intro: "I'm a 12th grade student at <a href='https://sj.k12.tr' target='_blank'>Istanbul Saint-Joseph French High School</a>. <br> I'm passionate about software, electronics and engineering, and I've been learning and building since primary school through programs like ÜZE, Çocuk Üniversitesi and DENEYAP. I co-founded and captained Conscius Robotics in the FIRST Robotics Competition, and I take care of the IT side of school events and projects, from websites to automation systems. I speak Turkish, English and French.",
        experience: "🏢 Experience",
        education: "🎓 Education",
        extracurriculars: "💡 Extracurricular Activities",
        projects: "🛠️ Projects",
        test_results: "📊 Test Results",
        languages: "🌐 Languages",
        competitions: "🏅 Robotics, Awards & Sports",
        jul: "July", aug: "August", jun: "June",
        internships: "🧑‍💼 Internships",
        current: "today",
        view_certificate: "View certificate",
        view: "View",
        visit_site: "Visit site",
        intern: "Internship",
        software: "Software",
        webdev: "Web Development",
        website: "Website",
        design: "Design", strategy: "Strategy", leadership: "Leadership",
        events: "Event Management", logistics: "Logistics",
        production: "Production Line", automation: "Automation", robotics: "Robotics",
        innovation: "Innovation", sound_light: "Sound & Lighting",
        cofounder_captain: "Co-founder & Captain",
        event_director: "Event Director",
        conscius_desc: "Co-founded the team and later coached and led it as Captain. Led the robot design, production, construction and strategy. Reached the finals in both seasons (Reefscape 2025, Rebuilt 2026); the 2026 season brought the Winner Award, Sustainability Award and Safety All Star Award at the Ankara Regional.",
        ftc_desc: "Co-organized the 2026 Kadıköy FTC Off-Season event, coordinating event logistics and competition operations.",
        toyota_desc: "Two weeks (July 6-17) on the production line, in maintenance and automation. Learned the Toyota Production System (TPS): 5S, 3M (Muda, Mura, Muri) and the 6 Stop methodology.",
        ege_desc: "Four weeks (Aug 4-29) in production, maintenance and automation. Learned finite element analysis (FEA) with Ansys in the R&D department.",
        alpin_desc: "Ten days (July 15-25) learning the fundamentals of automation robots: design, programming and assembly.",
        fmss_desc: "A one-week observation internship in both frontend and backend development.",
        it_lead: "IT Lead",
        mfinue_desc: "Developed the Connect software and the website of MFINUE (Francophone Model United Nations of Eurasia).",
        coding_team: "Software Development Team",
        coding_desc: "Developed the alumni website and the Sport en Fête event website, and resolved software-related issues of the school.",
        internet_club: "Internet Club",
        club_desc: "Transferred files and data to the new school website during 2022-2023 and managed the other members of the club.",
        sunpo_role: "Executive Member & Head of IT",
        sunpo_desc: "Directed sound and lighting during the Cachet and SUNPO conferences, and develop automation systems tailored to the events' needs.",
        innovation_team: "Innovation Team",
        innovation_desc: "Ranked in the top 3 of the school hackathon and now design a project for Erasmus+.",
        it_team: "IT Team",
        tutam_desc: "Developed a login system that collects guest data for the festival.",
        tedx_desc: "Managed all sound systems and lighting throughout the event.",
        connect_desc: "Software developed for MFINUE to support the conference's participants and organization.",
        sport_desc: "Event website built for the school's Sport en Fête event.",
        alumni: "Alumni Website",
        alumni_desc: "Alumni website of Saint-Joseph, developed as a member of the Software Development Team.",
        high_school: "High School",
        saint_joseph: "Istanbul Saint-Joseph French High School",
        edu_deneyap: "Software • Electronics • 3D • Mechanics",
        edu_cu: "Software • Electronics • 3D • Diction",
        edu_uze: "Software • AI • Cryptology",
        edu_typ: "Student & Python Teacher",
        listening: "Listening", reading: "Reading", speaking: "Speaking", writing: "Writing",
        turkish: "Turkish", english: "English", french: "French",
        mother_tongue: "Mother Tongue", c1: "C1 Proficiency",
        winner_award: "Winner Award",
        finalist_award: "Finalist Award",
        team_captain: "Team Captain", alliance_captain: "7th Alliance • Alliance Captain", regional_winners: "Regional Winners", regional_finalists: "Regional Finalists", sustainability: "Sustainability Award (Dow)",
        best_software: "Best Software",
        mech_captain: "Mechanics Captain",
        sports: "Sports", sports_sub: "Athletics",
        squash: "Squash", swimming: "Swimming", hockey: "Ice Hockey",
        created_by: "Designed & developed with 🩵 by Demir Ege Baykal",
    },
    "tr": {
        greeting: "👋 Merhaba!",
        name: "Ben, <span>Demir Ege Baykal</span>",
        intro: "Ben, <a href='https://sj.k12.tr' target='_blank'>İstanbul Saint-Joseph Fransız Lisesi</a>nde okuyan bir 12. sınıf öğrencisiyim. <br> Yazılım, elektronik ve mühendislikle ilgileniyorum; ilkokuldan beri ÜZE, Çocuk Üniversitesi ve DENEYAP gibi programlarla öğreniyor ve üretiyorum. FIRST Robotics Competition'da Conscius Robotics'in kurucu ortağı ve kaptanıydım; okul etkinlik ve projelerinin bilişim tarafıyla, web sitelerinden otomasyon sistemlerine kadar ilgileniyorum. Türkçe, İngilizce ve Fransızca biliyorum.",
        experience: "🏢 Deneyim",
        education: "🎓 Eğitim",
        extracurriculars: "💡 Okul Dışı Etkinlikler",
        projects: "🛠️ Projeler",
        test_results: "📊 Sınav Sonuçları",
        languages: "🌐 Diller",
        competitions: "🏅 Robotik, Ödüller ve Spor",
        jul: "Temmuz", aug: "Ağustos", jun: "Haziran",
        internships: "🧑‍💼 Stajlar",
        current: "bugün",
        view_certificate: "Sertifikayı görüntüle",
        view: "Görüntüle",
        visit_site: "Siteye git",
        intern: "Staj",
        software: "Yazılım",
        webdev: "Web Geliştirme",
        website: "Web Sitesi",
        design: "Tasarım", strategy: "Strateji", leadership: "Liderlik",
        events: "Etkinlik Yönetimi", logistics: "Lojistik",
        production: "Üretim Hattı", automation: "Otomasyon", robotics: "Robotik",
        innovation: "İnovasyon", sound_light: "Ses & Işık",
        cofounder_captain: "Kurucu Ortak & Kaptan",
        event_director: "Etkinlik Direktörü",
        conscius_desc: "Takımı kurucu ortak olarak kurdum, ardından kaptan olarak çalıştırıp yönettim. Robotun tasarım, üretim, inşa ve strateji süreçlerine liderlik ettim. İki sezonda da finale kaldık (Reefscape 2025, Rebuilt 2026); 2026 sezonunda Ankara Regional'da Kazanan Ödülü, Sürdürülebilirlik Ödülü ve Safety All Star Ödülü'nü aldık.",
        ftc_desc: "2026 Kadıköy FTC Off-Season etkinliğini birlikte organize ettim; etkinlik lojistiğini ve yarışma operasyonlarını koordine ettim.",
        toyota_desc: "İki hafta (6-17 Temmuz) boyunca üretim hattı, bakım ve otomasyon süreçlerini deneyimledim. Toyota Üretim Sistemi'ni (TPS) öğrendim: 5S, 3M (Muda, Mura, Muri) ve 6 Stop metodolojisi.",
        ege_desc: "Dört hafta (4-29 Ağustos) üretim, bakım ve otomasyon alanlarında çalıştım. Ar-Ge departmanında Ansys ile sonlu elemanlar analizini (FEA) öğrendim.",
        alpin_desc: "On gün (15-25 Temmuz) boyunca otomasyon robotlarının temellerini öğrendim: tasarım, programlama ve montaj.",
        fmss_desc: "Hem frontend hem backend geliştirme süreçlerini gözlemlediğim bir haftalık gözlem stajı.",
        it_lead: "IT Sorumlusu",
        mfinue_desc: "MFINUE (Avrasya Frankofon Model Birleşmiş Milletler) için Connect yazılımını ve web sitesini geliştirdim.",
        coding_team: "Yazılım Geliştirme Takımı",
        coding_desc: "Mezunlar web sitesini ve Sport en Fête etkinlik sitesini geliştirdik, okulun yazılımla ilgili sorunlarını çözdük.",
        internet_club: "İnternet Kulübü",
        club_desc: "2022-2023 boyunca dosya ve verileri yeni okul web sitesine aktardım ve kulübün diğer üyelerini yönettim.",
        sunpo_role: "Yönetim Kurulu Üyesi & IT Başkanı",
        sunpo_desc: "Cachet ve SUNPO konferanslarında ses ve ışık yönetimini üstlendim; etkinliklerin ihtiyaçlarına uygun otomasyon sistemleri geliştiriyorum.",
        innovation_team: "İnovasyon Takımı",
        innovation_desc: "Okul hackathon'unda ilk 3'e girdim ve şu anda bir Erasmus+ projesi tasarlıyorum.",
        it_team: "IT Ekibi",
        tutam_desc: "Festival için misafir verilerini toplayan bir giriş sistemi geliştirdim.",
        tedx_desc: "Etkinlik boyunca tüm ses sistemlerini ve ışıklandırmayı yönettim.",
        connect_desc: "MFINUE için, konferans katılımcılarını ve organizasyonu desteklemek amacıyla geliştirilen yazılım.",
        sport_desc: "Okulun Sport en Fête etkinliği için geliştirilen etkinlik web sitesi.",
        alumni: "Mezunlar Web Sitesi",
        alumni_desc: "Yazılım Geliştirme Takımı üyesi olarak geliştirdiğim Saint-Joseph mezunlar web sitesi.",
        high_school: "Lise",
        saint_joseph: "İstanbul Saint-Joseph Fransız Lisesi",
        edu_deneyap: "Yazılım • Elektronik • 3D • Mekanik",
        edu_cu: "Yazılım • Elektronik • 3D • Diksiyon",
        edu_uze: "Yazılım • Yapay Zeka • Kriptoloji",
        edu_typ: "Öğrenci & Python Eğitmeni",
        listening: "Dinleme", reading: "Okuma", speaking: "Konuşma", writing: "Yazma",
        turkish: "Türkçe", english: "İngilizce", french: "Fransızca",
        mother_tongue: "Ana Dil", c1: "C1 Yetkinlik",
        winner_award: "Kazanan Ödülü",
        finalist_award: "Finalist Ödülü",
        team_captain: "Takım Kaptanı", alliance_captain: "7. İttifak • İttifak Kaptanı", regional_winners: "Bölge Kazananı", regional_finalists: "Bölge Finalisti", sustainability: "Sürdürülebilirlik Ödülü (Dow)",
        best_software: "En İyi Yazılım",
        mech_captain: "Mekanik Kaptanı",
        sports: "Spor", sports_sub: "Atletizm",
        squash: "Squash", swimming: "Yüzme", hockey: "Buz Hokeyi",
        created_by: "Demir Ege Baykal tarafından 🩵 ile tasarlandı ve geliştirildi",
    },
    "fr": {
        greeting: "👋 Bonjour!",
        name: "Je suis <span>Demir Ege Baykal</span>",
        intro: "Je suis élève de terminale au <a href='https://sj.k12.tr' target='_blank'>Lycée Français Saint-Joseph d'Istanbul</a>. <br> Je suis passionné par le logiciel, l'électronique et l'ingénierie, et j'apprends et je crée depuis l'école primaire grâce à des programmes comme ÜZE, Çocuk Üniversitesi et DENEYAP. J'ai cofondé et dirigé Conscius Robotics en tant que capitaine à la FIRST Robotics Competition, et je m'occupe du volet informatique d'événements et de projets de l'école, des sites web aux systèmes d'automatisation. Je parle turc, anglais et français.",
        experience: "🏢 Expérience",
        education: "🎓 Formation",
        extracurriculars: "💡 Activités périscolaires",
        projects: "🛠️ Projets",
        test_results: "📊 Résultats d'épreuves",
        languages: "🌐 Langues",
        competitions: "🏅 Robotique, prix et sport",
        jul: "Juillet", aug: "Août", jun: "Juin",
        internships: "🧑‍💼 Stages",
        current: "aujourd'hui",
        view_certificate: "Afficher le diplôme",
        view: "Afficher",
        visit_site: "Visiter le site",
        intern: "Stage",
        software: "Logiciel",
        webdev: "Développement web",
        website: "Site web",
        design: "Conception", strategy: "Stratégie", leadership: "Leadership",
        events: "Gestion d'événements", logistics: "Logistique",
        production: "Ligne de production", automation: "Automatisation", robotics: "Robotique",
        innovation: "Innovation", sound_light: "Son & éclairage",
        cofounder_captain: "Cofondateur & Capitaine",
        event_director: "Directeur de l'événement",
        conscius_desc: "J'ai cofondé l'équipe, puis je l'ai encadrée et dirigée en tant que capitaine. J'ai dirigé la conception, la fabrication du robot et la stratégie. Finale atteinte lors des deux saisons (Reefscape 2025, Rebuilt 2026) ; en 2026, Prix du gagnant, Prix de la durabilité et Prix de la sécurité All Star au Ankara Regional.",
        ftc_desc: "J'ai coorganisé l'événement Kadıköy FTC Off-Season 2026 : logistique et coordination de la compétition.",
        toyota_desc: "Deux semaines (6-17 juillet) : ligne de production, maintenance et automatisation. Découverte du Toyota Production System (TPS) : 5S, 3M (Muda, Mura, Muri) et méthode 6 Stop.",
        ege_desc: "Quatre semaines (4-29 août) : production, maintenance et automatisation. Initiation à l'analyse par éléments finis (Ansys) au département R&D.",
        alpin_desc: "Dix jours (15-25 juillet) pour découvrir les principes fondamentaux des robots d'automatisation : conception, programmation et assemblage.",
        fmss_desc: "Stage d'observation d'une semaine en développement frontend et backend.",
        it_lead: "Responsable informatique",
        mfinue_desc: "Développement du logiciel Connect et du site web du MFINUE (Modèle Francophone des Nations Unies en Eurasie).",
        coding_team: "Équipe de développement logiciel",
        coding_desc: "Nous avons développé le site des anciens élèves et celui de Sport en Fête, et résolu les problèmes informatiques de l'école.",
        internet_club: "Club Internet",
        club_desc: "Migration des fichiers et données vers le nouveau site de l'école en 2022-2023 et coordination des membres du club.",
        sunpo_role: "Membre exécutif & responsable informatique",
        sunpo_desc: "Gestion du son et de l'éclairage lors des conférences Cachet et SUNPO ; développement de systèmes d'automatisation adaptés aux besoins des événements.",
        innovation_team: "Équipe d'innovation",
        innovation_desc: "Top 3 au hackathon de l'école ; conception d'un projet Erasmus+.",
        it_team: "Équipe informatique",
        tutam_desc: "Développement d'un système de connexion qui collecte les données des invités du festival.",
        tedx_desc: "Gestion de tous les systèmes de son et d'éclairage pendant l'événement.",
        connect_desc: "Logiciel développé pour le MFINUE afin de soutenir les participants et l'organisation de la conférence.",
        sport_desc: "Site web de l'événement Sport en Fête de l'école.",
        alumni: "Site des anciens élèves",
        alumni_desc: "Site des anciens élèves de Saint-Joseph, développé au sein de l'équipe de développement logiciel.",
        high_school: "Lycée",
        saint_joseph: "Lycée Français Saint-Joseph d'Istanbul",
        edu_deneyap: "Logiciel • Électronique • 3D • Mécanique",
        edu_cu: "Logiciel • Électronique • 3D • Diction",
        edu_uze: "Logiciel • IA • Cryptologie",
        edu_typ: "Élève & enseignant de Python",
        listening: "Compréhension orale", reading: "Compréhension écrite", speaking: "Production orale", writing: "Production écrite",
        turkish: "Turc", english: "Anglais", french: "Français",
        mother_tongue: "Langue maternelle", c1: "C1 Maîtrise",
        winner_award: "Prix du gagnant",
        finalist_award: "Prix finaliste",
        team_captain: "Capitaine d'équipe", alliance_captain: "7e alliance • Capitaine d'alliance", regional_winners: "Vainqueurs régionaux", regional_finalists: "Finalistes régionaux", sustainability: "Prix de la durabilité (Dow)",
        best_software: "Meilleur logiciel",
        mech_captain: "Capitaine mécanique",
        sports: "Sport", sports_sub: "Athlétisme",
        squash: "Squash", swimming: "Natation", hockey: "Hockey sur glace",
        created_by: "Conçu et développé avec 🩵 par Demir Ege Baykal",
    }
};

function updateContent(language) {
    document.querySelectorAll('[data-translate]').forEach(function (element) {
        const key = element.getAttribute('data-translate');
        element.innerHTML = translations[language][key] ?? '';
    });
}

function updateURLParameter(param, value) {
    const url = new URL(window.location.href);
    url.searchParams.set(param, value);
    window.history.replaceState({}, '', url);
}

function getURLParameter(name) {
    return new URLSearchParams(window.location.search).get(name);
}

document.querySelectorAll('input[name="language"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
        const selectedLang = this.value;
        updateContent(selectedLang);
        updateURLParameter('lang', selectedLang);
    });
});

let initialLang = getURLParameter('lang') || 'en';
if (!translations.hasOwnProperty(initialLang)) {
    initialLang = 'en';
}
document.querySelector(`input[name="language"][value="${initialLang}"]`).checked = true;
updateContent(initialLang);
updateURLParameter('lang', initialLang);

document.querySelectorAll('.section-title').forEach(function (sectionTitle) {
    sectionTitle.addEventListener('click', function () {
        const sectionId = this.getAttribute('data-target');
        const sectionContent = document.getElementById(sectionId);
        const chevron = this.querySelector('.chevron');

        if (sectionContent.style.maxHeight) {
            sectionContent.style.maxHeight = null;
        } else {
            sectionContent.style.maxHeight = sectionContent.scrollHeight + 'px';
        }

        sectionContent.classList.toggle('active');
        chevron.classList.toggle('rotate');
    });
});

// Tooltip taşma kontrolü (tüm tooltip'ler için)
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.tooltip').forEach(function (tooltip) {
        const tooltipText = tooltip.querySelector('.tooltip-text');
        if (!tooltipText) return;

        tooltip.addEventListener('mouseenter', function () {
            const rect = tooltipText.getBoundingClientRect();
            if (rect.right > window.innerWidth) {
                tooltipText.style.left = 'auto';
                tooltipText.style.right = '0';
                tooltipText.style.transform = 'none';
            } else if (rect.left < 0) {
                tooltipText.style.left = '0';
                tooltipText.style.right = 'auto';
                tooltipText.style.transform = 'none';
            }
        });

        tooltip.addEventListener('mouseleave', function () {
            tooltipText.style.left = '50%';
            tooltipText.style.right = 'auto';
            tooltipText.style.transform = 'translateX(-50%)';
        });
    });
});

const sections = document.querySelectorAll('.section-title');
sections.forEach((section, index) => {
    section.style.setProperty('--index', index);
    section.style.setProperty('--animation-delay', '0.2s');
});

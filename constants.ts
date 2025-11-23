
import { Project, Mentor, SiteSettings } from './types';

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  heroTitle: {
    content: {
      AZE: "AKUSTEAM 2025",
      ENG: "AKUSTEAM 2025",
      TR: "AKUSTEAM 2025",
      RU: "AKUSTEAM 2025"
    },
    color: "#CCD6F6", // tech-white
    fontSize: "4.5rem"
  },
  heroSubtitle: {
    content: {
      AZE: "İnqilabi yenilikləri kəşf edin, onları yaradan dahi insanlarla tanış olun və sabahımızı formalaşdıran layihələri araşdırın.",
      ENG: "Discover groundbreaking innovations, meet the brilliant minds behind them, and explore the projects shaping our tomorrow.",
      TR: "Çığır açan yenilikleri keşfedin, arkasındaki parlak zihinlerle tanışın ve yarınımızı şekillendiren projeleri inceleyin.",
      RU: "Откройте для себя революционные инновации, познакомьтесь с гениальными умами, стоящими за ними, и изучите проекты, формирующие наше завтра."
    },
    color: "#8892B0", // tech-slate
    fontSize: "1.25rem"
  },
  logoTop: {
    content: {
      AZE: "AZƏRBAYCAN",
      ENG: "AZERBAIJAN",
      TR: "AZERBAYCAN",
      RU: "АЗЕРБАЙДЖАН"
    },
    color: "#CCD6F6",
    fontSize: "12px"
  },
  logoMiddle: {
    content: {
      AZE: "KOOPERASİYA",
      ENG: "COOPERATION",
      TR: "KOOPERASYON",
      RU: "КООПЕРАЦИИ"
    },
    color: "#CCD6F6",
    fontSize: "24px"
  },
  logoBottom: {
    content: {
      AZE: "UNİVERSİTETİ",
      ENG: "UNIVERSITY",
      TR: "ÜNİVERSİTESİ",
      RU: "УНИВЕРСИТЕТ"
    },
    color: "#CCD6F6",
    fontSize: "12px"
  },
  showGame: true
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 1,
    teamName: {
      AZE: "Komanda Alpha",
      ENG: "Team Alpha",
      TR: "Takım Alfa",
      RU: "Команда Альфа"
    },
    logo: "https://picsum.photos/100/100?random=201",
    image: "https://picsum.photos/800/600?random=1",
    shortDescription: {
      AZE: "Məlumat analizi üçün innovativ süni intellekt həlli.",
      ENG: "An innovative AI-powered solution for data analysis.",
      TR: "Veri analizi için yenilikçi yapay zeka destekli çözüm.",
      RU: "Инновационное решение на основе ИИ для анализа данных."
    },
    longDescription: {
      AZE: "Komanda Alpha, böyük verilənlər bazasından real vaxt rejimində məlumatlar əldə etmək üçün maşın öyrənməsindən istifadə edən qabaqcıl platforma hazırlayıb. Bu sistem bizneslərə daha ağıllı qərarlar verməyə kömək edir. Kontekst və nüansları başa düşmək üçün transformer əsaslı arxitekturadan istifadə edilir.",
      ENG: "Team Alpha has developed a cutting-edge platform that leverages machine learning to provide real-time insights from large datasets, helping businesses make smarter decisions. The system utilizes a transformer-based architecture to understand context and nuance in unstructured data.",
      TR: "Takım Alfa, büyük veri kümelerinden gerçek zamanlı içgörüler sağlamak için makine öğreniminden yararlanan ve işletmelerin daha akıllı kararlar almasına yardımcı olan son teknoloji bir platform geliştirdi. Sistem, yapılandırılmamış verilerdeki bağlamı ve nüansı anlamak için transformatör tabanlı bir mimari kullanır.",
      RU: "Команда Альфа разработала передовую платформу, которая использует машинное обучение для предоставления аналитики в реальном времени из больших наборов данных, помогая бизнесу принимать более разумные решения. Система использует архитектуру трансформеров для понимания контекста и нюансов в неструктурированных данных."
    },
    members: ["John Doe", "Jane Smith", "Alice Johnson"],
    projectLink: "https://github.com/team-alpha",
    gallery: [
      "https://picsum.photos/800/600?random=11",
      "https://picsum.photos/800/600?random=12"
    ],
    video: ""
  },
  {
    id: 2,
    teamName: {
      AZE: "Komanda Beta",
      ENG: "Team Beta",
      TR: "Takım Beta",
      RU: "Команда Бета"
    },
    logo: "https://picsum.photos/100/100?random=202",
    image: "https://picsum.photos/800/600?random=2",
    shortDescription: {
      AZE: "Təhlükəsiz fayl paylaşımı üçün mərkəzləşdirilməmiş tətbiq.",
      ENG: "A decentralized application for secure file sharing.",
      TR: "Güvenli dosya paylaşımı için merkeziyetsiz bir uygulama.",
      RU: "Децентрализованное приложение для безопасного обмена файлами."
    },
    longDescription: {
      AZE: "Blokçeyn texnologiyası üzərində qurulan Komanda Beta layihəsi, təhlükəsiz əməkdaşlıq üçün uçdan-uca şifrələmə və istifadəçi məlumatlarının suverenliyini təmin edir. Saxlama üçün IPFS və giriş nəzarəti üçün Ethereum smart kontraktlarından istifadə edir.",
      ENG: "Built on blockchain technology, Team Beta's project ensures end-to-end encryption and user data sovereignty for a new era of secure collaboration. It utilizes IPFS for storage and Ethereum smart contracts for access control.",
      TR: "Blokzinciri teknolojisi üzerine inşa edilen Takım Beta'nın projesi, güvenli işbirliği için uçtan uca şifreleme ve kullanıcı veri egemenliği sağlar. Depolama için IPFS ve erişim kontrolü için Ethereum akıllı sözleşmeleri kullanır.",
      RU: "Проект команды Бета, построенный на технологии блокчейн, обеспечивает сквозное шифрование и суверенитет пользовательских данных для новой эры безопасного сотрудничества. Использует IPFS для хранения и смарт-контракты Ethereum для контроля доступа."
    },
    members: ["Peter Jones", "Mary Williams"],
    projectLink: "https://github.com/team-beta",
    gallery: [],
    video: ""
  },
  {
    id: 3,
    teamName: {
      AZE: "Komanda Gamma",
      ENG: "Team Gamma",
      TR: "Takım Gama",
      RU: "Команда Гамма"
    },
    logo: "https://picsum.photos/100/100?random=203",
    image: "https://picsum.photos/800/600?random=3",
    shortDescription: {
      AZE: "Ağıllı kənd təsərrüfatı üçün yeni nəsil IoT ekosistemi.",
      ENG: "Next-gen IoT ecosystem for smart agriculture.",
      TR: "Akıllı tarım için yeni nesil IoT ekosistemi.",
      RU: "IoT-экосистема нового поколения для умного сельского хозяйства."
    },
    longDescription: {
      AZE: "Komanda Gamma, torpağın sağlamlığını, rütubəti və məhsul artımını izləmək üçün az enerji sərf edən sensorlar şəbəkəsini təqdim edir. Məlumatlar fermerlərin məhsuldarlığı optimallaşdırması üçün 3D paneldə vizuallaşdırılır.",
      ENG: "Team Gamma brings you a network of low-power sensors designed to monitor soil health, humidity, and crop growth patterns. The data is visualized in a 3D dashboard for farmers to optimize yield.",
      TR: "Takım Gama, toprak sağlığını, nemi ve mahsul büyüme modellerini izlemek için tasarlanmış düşük güçlü sensörler ağı sunar. Veriler, çiftçilerin verimi optimize etmesi için 3D bir panoda görselleştirilir.",
      RU: "Команда Гамма представляет сеть датчиков с низким энергопотреблением для мониторинга здоровья почвы, влажности и роста урожая. Данные визуализируются на 3D-панели для оптимизации урожайности."
    },
    members: ["Robert Brown", "Emily Davis", "Michael Wilson"],
    projectLink: "https://github.com/team-gamma",
    gallery: [],
    video: ""
  },
  {
    id: 4,
    teamName: {
      AZE: "Komanda Delta",
      ENG: "Team Delta",
      TR: "Takım Delta",
      RU: "Команда Дельта"
    },
    image: "https://picsum.photos/800/600?random=4",
    shortDescription: {
      AZE: "Daxili məkanlar üçün AR Naviqasiya sistemi.",
      ENG: "AR Navigation system for indoor environments.",
      TR: "İç mekanlar için AR Navigasyon sistemi.",
      RU: "Система AR-навигации для помещений."
    },
    longDescription: {
      AZE: "Qabaqcıl kompüter görmə texnologiyasından istifadə edərək, Komanda Delta, istifadəçilərə hava limanları və ticarət mərkəzləri kimi mürəkkəb daxili məkanlarda 3D yol tapma örtükləri ilə naviqasiya etməyə kömək edən artırılmış reallıq tətbiqi yaratmışdır.",
      ENG: "Using advanced computer vision, Team Delta has created an augmented reality application that helps users navigate complex indoor spaces like airports and malls with 3D pathfinding overlays.",
      TR: "Gelişmiş bilgisayar görüşünü kullanan Takım Delta, kullanıcıların havaalanları ve alışveriş merkezleri gibi karmaşık iç mekanlarda 3D yol bulma katmanlarıyla gezinmelerine yardımcı olan bir artırılmış gerçeklik uygulaması oluşturdu.",
      RU: "Используя передовое компьютерное зрение, команда Дельта создала приложение дополненной реальности, которое помогает пользователям ориентироваться в сложных помещениях, таких как аэропорты и торговые центры, с помощью 3D-наложения маршрутов."
    },
    members: ["Sarah Miller", "David Garcia"],
    projectLink: "https://github.com/team-delta",
    gallery: [],
    video: ""
  }
];

export const INITIAL_MENTORS: Mentor[] = [
  {
    id: 1,
    name: "Dr. Elşən Abbasov",
    role: {
      AZE: "Təşkilatçı / Dekan",
      ENG: "Organizer / Dean",
      TR: "Organizatör / Dekan",
      RU: "Организатор / Декан"
    },
    image: "https://picsum.photos/400/400?random=100",
    social: {
      linkedin: "#",
      facebook: "#",
      instagram: "#",
      x: "#"
    }
  },
  {
    id: 2,
    name: "Sadıqov Rəşad",
    role: {
      AZE: "Baş Mentor",
      ENG: "Head Mentor",
      TR: "Baş Mentor",
      RU: "Главный Ментор"
    },
    image: "https://picsum.photos/400/400?random=101",
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    id: 3,
    name: "Əliyeva Aysel",
    role: {
      AZE: "Texniki Mentor",
      ENG: "Technical Mentor",
      TR: "Teknik Mentor",
      RU: "Технический Ментор"
    },
    image: "https://picsum.photos/400/400?random=102",
    social: {
      linkedin: "#",
      x: "#"
    }
  },
  {
    id: 4,
    name: "Həsənov Tural",
    role: {
      AZE: "Layihə Meneceri",
      ENG: "Project Manager",
      TR: "Proje Yöneticisi",
      RU: "Менеджер Проектов"
    },
    image: "https://picsum.photos/400/400?random=103",
    social: {
      facebook: "#",
      instagram: "#"
    }
  }
];
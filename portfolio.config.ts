// Chỉnh sửa nội dung portfolio tại đây. Để trống URL nếu chưa có.
// Ảnh và CV: đặt vào public/, rồi dùng đường dẫn như "/avatar.jpg", "/cv.pdf".
export default {
  name: "Phạm Ngô Minh Đạt",
  brand: "mynh.",
  greeting: "Xin chào, mình là",
  role: "Developer & Creative Thinker",
  description: "Mình yêu thích xây dựng những trải nghiệm số chỉn chu, kết hợp công nghệ và sự sáng tạo.",
  location: "Việt Nam",
  status: "Sẵn sàng cho những cơ hội mới",
  avatar: "",
  cv: "/cv-pham-ngo-minh-dat.pdf",
  coverLetter: "/cover-letter-pham-ngo-minh-dat.pdf",
  email: "phamngominhdat01@gmail.com",
  socials: [
    { label: "GitHub", icon: "mdi:github", url: "https://github.com/mynh19122003" },
    { label: "Facebook", icon: "mdi:facebook", url: "https://www.facebook.com/start.rika.9/" },
  ],
  skills: [
    { name: "C", icon: "devicon:c" },
    { name: "C#", icon: "devicon:csharp" },
    { name: "Dart", icon: "devicon:dart" },
    { name: "JavaScript", icon: "devicon:javascript" },
    { name: "TypeScript", icon: "devicon:typescript" },
    { name: "PHP", icon: "devicon:php" },
    { name: "Python", icon: "devicon:python" },
    { name: "Kotlin", icon: "devicon:kotlin" },
    { name: "HTML5", icon: "devicon:html5" },
    { name: "React", icon: "devicon:react" },
    { name: "Next.js", icon: "devicon:nextjs" },
    { name: "Vue", icon: "devicon:vuejs" },
    { name: "Sass", icon: "devicon:sass" },
    { name: "Vite", icon: "devicon:vitejs" },
    { name: "Tailwind CSS", icon: "devicon:tailwindcss" },
    { name: "Node.js", icon: "devicon:nodejs" },
    { name: "MySQL", icon: "devicon:mysql" },
    { name: "MongoDB", icon: "devicon:mongodb" },
    { name: "WordPress", icon: "devicon:wordpress" },
    { name: "Git", icon: "devicon:git" },
  ],
  tools: [
    { name: "Figma", icon: "devicon:figma" },
    { name: "VS Code", icon: "devicon:vscode" },
    { name: "Xcode", icon: "devicon:xcode" },
    { name: "Raspberry Pi", icon: "devicon:raspberrypi" },
    { name: "Linux", icon: "devicon:linux" },
    { name: "macOS", icon: "devicon:apple" },
    { name: "Ubuntu", icon: "devicon:ubuntu" },
    { name: "Docker", icon: "devicon:docker" },
    { name: "GitHub", icon: "mdi:github" },
  ],
  about: [
    "Mình là Phạm Ngô Minh Đạt. Trong hai năm làm lập trình viên, mình phát triển website và ứng dụng di động với React, React Native và PHP.",
    "Mình cũng có hai năm làm kinh doanh, từng tư vấn dịch vụ internet, camera và thiết kế website theo nhu cầu và ngân sách của khách hàng.",
    "Trong chín tháng làm kỹ thuật viên camera, mình trực tiếp khảo sát, đi dây và chỉnh góc quay. Phần mình thích nhất là hướng dẫn khách tự xem lại video trên điện thoại.",
  ],
  featuredProjects: [
    "aquora-thuy-san",
    "Web-Booster",
    "Cinema-App",
    "Skipli---IE-Viet-test",
    "son-son-mai-sac"
  ],
  projects: [
    {
      "name": "aquora-thuy-san",
      "url": "",
      "image": "",
      "source": "https://github.com/mynh19122003/aquora-thuy-san",
      "displayName": "Tôm Cá Khoẻ",
      "coverIcon": "heroicons:sparkles",
      "tags": [
        "AI",
        "Gemini",
        "Windows"
      ],
      "period": "12/2026",
      "description": "Mình tích hợp AI để người nuôi có thể gửi ảnh và đặt câu hỏi về ao nuôi. Ứng dụng hỗ trợ nhận diện dấu hiệu bệnh và tra cứu 223 bệnh trên 42 loài thủy sản."
    },
    {
      "name": "Web-Booster",
      "url": "",
      "image": "",
      "source": "https://github.com/mynh19122003/Web-Booster",
      "displayName": "ASCEND · Dịch vụ cày thuê game",
      "coverIcon": "heroicons:trophy",
      "tags": [
        "Next.js",
        "TypeScript",
        "Socket.IO"
      ],
      "period": "10/2026",
      "description": "Mình xây dựng giao diện đặt dịch vụ và tích hợp trò chuyện theo thời gian thực để khách hàng trao đổi trực tiếp với nhân viên về yêu cầu của mình."
    },
    {
      "name": "Cinema-App",
      "displayName": "Cinema App",
      "coverIcon": "heroicons:film",
      "description": "Mình xây dựng luồng đặt vé trên điện thoại, từ xem thông tin phim và chọn vé đến tra cứu lịch sử đặt vé.",
      "tags": [
        "Expo",
        "React Native",
        "TypeScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/Cinema-App",
      "period": "06/2026 – 09/2026"
    },
    {
      "name": "Skipli---IE-Viet-test",
      "displayName": "Skipli · Quản lý công việc",
      "coverIcon": "heroicons:clipboard-document-check",
      "description": "Ứng dụng giúp quản lý giao việc và theo dõi tiến độ. Mình tích hợp trò chuyện trực tuyến để quản lý và nhân viên trao đổi ngay trong ứng dụng.",
      "tags": [
        "Next.js",
        "Express",
        "Socket.IO",
        "Firebase"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/Skipli---IE-Viet-test",
      "period": "06/2026 – 09/2026"
    },
    {
      "name": "son-son-mai-sac",
      "displayName": "Sơn Sơn Mài Sắc",
      "coverIcon": "heroicons:paint-brush",
      "description": "Mình dùng Three.js để mô phỏng thao tác mài sơn. Người xem có thể khám phá từng lớp vật liệu và tự tạo tác phẩm trong không gian 3D.",
      "tags": [
        "Next.js",
        "TypeScript",
        "Three.js"
      ],
      "image": "",
      "url": "https://son-son-mai-sac.vercel.app",
      "source": "https://github.com/mynh19122003/son-son-mai-sac",
      "period": "06/2026 – 09/2026"
    },
    {
      "name": "bot-discord",
      "description": "Mình lập trình bot Discord để các thành viên chia sẻ ảnh và chọn GIF từ Giphy ngay trong cuộc trò chuyện.",
      "tags": [
        "TypeScript",
        "Discord",
        "Giphy"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/bot-discord",
      "displayName": "Locket Bot",
      "coverIcon": "heroicons:chat-bubble-left-right",
      "period": "02/2026 – 05/2026"
    },
    {
      "name": "timelitecloting-website-master",
      "description": "Mình cập nhật tài liệu tính năng cho website thời trang Timelite để người đọc dễ tra cứu các chức năng của cửa hàng.",
      "tags": [
        "JavaScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/timelitecloting-website-master",
      "displayName": "Timelite",
      "coverIcon": "heroicons:shopping-bag",
      "period": "02/2026 – 05/2026"
    },
    {
      "name": "web-banaodai",
      "description": "Mình xây dựng phần nhập và kiểm tra mã giảm giá, áp dụng ưu đãi vào tổng tiền khi khách thanh toán.",
      "tags": [
        "TypeScript"
      ],
      "image": "",
      "url": "https://web-banaodai.vercel.app",
      "source": "https://github.com/mynh19122003/web-banaodai",
      "displayName": "Web bán áo dài",
      "coverIcon": "heroicons:shopping-cart",
      "period": "10/2025 – 01/2026"
    },
    {
      "name": "software-marketplace",
      "description": "Mình xây dựng giao diện duyệt phần mềm, đăng ký tài khoản và thanh toán cho cửa hàng phần mềm.",
      "tags": [
        "TypeScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/software-marketplace",
      "displayName": "Software Marketplace",
      "coverIcon": "heroicons:computer-desktop",
      "period": "10/2025 – 01/2026"
    }
  ],
  otherProjects: [
    {
      "name": "Weather-App-Flutter",
      "description": "Weather-App-Flutter",
      "tags": [
        "Dart"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/Weather-App-Flutter"
    },
    {
      "name": "App-Cinema",
      "description": "",
      "tags": [],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/App-Cinema"
    },
    {
      "name": "AppXemPhim",
      "description": "",
      "tags": [
        "TypeScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/AppXemPhim"
    },
    {
      "name": "Uno",
      "description": "",
      "tags": [
        "JavaScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/Uno"
    },
    {
      "name": "project-zomboid-panel",
      "description": "",
      "tags": [
        "TypeScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/project-zomboid-panel"
    },
    {
      "name": "photo-sharing-v1",
      "description": "",
      "tags": [
        "JavaScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/photo-sharing-v1"
    },
    {
      "name": "App-Admin-TImecloting",
      "description": "",
      "tags": [
        "Dart"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/App-Admin-TImecloting"
    },
    {
      "name": "wed-timelite-cloting",
      "description": "",
      "tags": [
        "TypeScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/wed-timelite-cloting"
    },
    {
      "name": "admin-web-main",
      "description": "",
      "tags": [
        "JavaScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/admin-web-main"
    },
    {
      "name": "web-mkp",
      "description": "",
      "tags": [
        "TypeScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/web-mkp"
    },
    {
      "name": "ReactJS-30Day---1",
      "description": "",
      "tags": [
        "JavaScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/ReactJS-30Day---1"
    },
    {
      "name": "ReactJS-30Day",
      "description": "",
      "tags": [],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/ReactJS-30Day"
    },
    {
      "name": "BarberApp",
      "description": "",
      "tags": [
        "JavaScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/BarberApp"
    },
    {
      "name": "PortfolioWeb",
      "description": "",
      "tags": [
        "TypeScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/PortfolioWeb"
    },
    {
      "name": "WindowApp",
      "description": "",
      "tags": [],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/WindowApp"
    },
    {
      "name": "AdminWeb---Main",
      "description": "",
      "tags": [
        "JavaScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/AdminWeb---Main"
    },
    {
      "name": "test_nodejs",
      "description": "",
      "tags": [
        "JavaScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/test_nodejs"
    },
    {
      "name": "DATN_TheMode-main",
      "description": "",
      "tags": [
        "JavaScript"
      ],
      "image": "",
      "url": "",
      "source": "https://github.com/mynh19122003/DATN_TheMode-main"
    }
  ],
  experience: [
    {
      "period": "01/2025 – 09/2025",
      "role": "Nhân viên kỹ thuật lắp đặt camera",
      "company": "Công ty Công Nghệ Mới",
      "description": "Khảo sát vị trí, đi dây, lắp đặt và cấu hình camera. Kiểm tra hình ảnh và hướng dẫn khách xem lại video trên điện thoại."
    },
    {
      "period": "07/2024 – 12/2024",
      "role": "Nhân viên kinh doanh thị trường",
      "company": "Mikiri",
      "description": "Chăm sóc cửa hàng theo tuyến và mở rộng mạng lưới điểm bán. Kiểm tra tồn kho, tư vấn nhập hàng và theo dõi giao hàng."
    },
    {
      "period": "03/2024 – 06/2024",
      "role": "Nhân viên kinh doanh phòng trọ",
      "company": "Unite",
      "description": "Đăng tin cho thuê, chọn phòng theo khu vực và ngân sách của khách. Hẹn lịch xem phòng, giải thích chi phí và hỗ trợ đặt cọc."
    },
    {
      "period": "01/2024 – 03/2024",
      "role": "Nhân viên kinh doanh website",
      "company": "BM Web",
      "description": "Thu hút khách hàng qua quảng cáo Facebook và Google. Tư vấn dịch vụ thiết kế website, chốt đơn và chăm sóc khách hàng cũ."
    },
    {
      "period": "01/2023 – 12/2023",
      "role": "Nhân viên kinh doanh internet và camera",
      "company": "FPT Quận 12",
      "description": "Tìm khách qua quảng cáo trực tuyến và tờ rơi. Tư vấn gói internet và camera tại nhà, khảo sát điểm đấu nối và chốt đơn."
    },
    {
      "period": "05/2022 – 12/2022",
      "role": "Lập trình viên React Native và React",
      "company": "EnglishWing",
      "description": "Phát triển ứng dụng React Native và giao diện web React. Tích hợp API và phối hợp với nhóm thiết kế để cải thiện trải nghiệm người dùng."
    },
    {
      "period": "12/2020 – 03/2022",
      "role": "Lập trình viên React Native và PHP",
      "company": "Hydra Cyborg",
      "description": "Phát triển ứng dụng React Native cho iOS và Android. Xây dựng hệ thống quản lý nội dung bằng PHP, thiết kế cơ sở dữ liệu MySQL, tối ưu truy vấn SQL và viết API cho web và di động."
    }
  ],
  education: [
    {
      "period": "2020 – 2022",
      "role": "Lập trình và thiết kế website",
      "company": "Cao đẳng Lý Tự Trọng"
    },
    {
      "period": "2017 – 2020",
      "role": "Máy tính",
      "company": "Trung cấp Bách Nghệ"
    }
  ],
}

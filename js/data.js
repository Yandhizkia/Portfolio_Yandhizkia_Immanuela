window.PORTFOLIO_PROJECTS = [
  {
    id: "tiketapasaja",
    title: "tiketapasaja.com — Event Ticket Booking Website",
    shortTitle: "tiketapasaja.com",
    course: "Back-End Programming",
    category: "web",
    track: "web",
    kind: "backend",
    year: "2025",
    format: "Academic group project",
    summary:
      "A group project for the Back-End Programming course, built with Laravel.",
    cardText:
      "Implemented the homepage event listing, retrieved event data through HomeController, and linked event cards to the ticket-selection page.",
    overview:
      "tiketapasaja.com is an event ticket-booking website developed as a Back-End Programming final project. The homepage displays available events with details such as event name, location, date, and ticket price.",
    role: "Worked on the homepage backend flow and helped integrate the pages developed by the team.",
    contribution:
      "Built the backend flow for the homepage by using HomeController to retrieve event records from the database and pass them to the Blade view. Added a “Buy Ticket” button to each event card and linked it to the ticket-selection page developed by a teammate. I also created the shared GitHub repository, helped connect the team’s pages, and participated in preparing the project presentation video. The ticket-selection and payment logic were handled by other teammates.",
    stack: ["PHP", "Laravel", "Blade", "Tailwind CSS", "MySQL"],
    tools: ["Visual Studio Code", "Git", "GitHub"],
    features: [
      "Dynamic homepage event listing retrieved from the database",
      "Event cards displaying event details",
      "Buy Ticket navigation to the ticket-selection page developed by a teammate",
    ],
    challenges:
      "Connecting the homepage controller and database records to the Blade view, while integrating the homepage with pages developed by other team members.",
    repo: "https://github.com/Yandhizkia/Project-UAS-Backend",
    repositories: [
      {
        label: "GitHub repository",
        url: "https://github.com/Yandhizkia/Project-UAS-Backend",
      },
    ],
    demo: "",
    video: "",
    cover: "assets/projects/tiketapasaja/cover_project_tiketapasaja.png",
    gallery: [
      {
        src: "assets/projects/tiketapasaja/gallery/homepage_website.png",
        alt: "Homepage with the event ticket list (My Contribution)",
        caption: "Homepage with the event ticket list (My Contribution)",
      },
      {
        src: "assets/projects/tiketapasaja/gallery/login_page.png",
        alt: "User Login Page",
        caption: "User Login Page",
      },
      {
        src: "assets/projects/tiketapasaja/gallery/register_page.png",
        alt: "User Register Page",
        caption: "User Register Page",
      },
      {
        src: "assets/projects/tiketapasaja/gallery/forgot_password_page.png",
        alt: "User Forgot Password Page",
        caption: "User Forgot Password Page",
      },
      {
        src: "assets/projects/tiketapasaja/gallery/profile_page.png",
        alt: "User Profile Page",
        caption: "User Profile Page",
      },
      {
        src: "assets/projects/tiketapasaja/gallery/ticket_type_page.png",
        alt: 'Ticket Type Selection Page (My Contribution: Link this page via "Pesan Tiket" Button)',
        caption:
          'Ticket Type Selection Page (My Contribution: Link this page via "Pesan Tiket" Button)',
      },
      {
        src: "assets/projects/tiketapasaja/gallery/ticket_type_page2.png",
        alt: 'Ticket Type Selection Page (After Pressing "Next" Button)',
        caption: 'Ticket Type Selection Page (After Pressing "Next" Button)',
      },
      {
        src: "assets/projects/tiketapasaja/gallery/purchase_history_page.png",
        alt: "User Dashboard (Purchase History)",
        caption: "User Dashboard (Purchase History)",
      },
    ],
    screenshot: "",
  },
  {
    id: "ltmu-pingpong",
    title: "LTMU — UKM Ping Pong Website",
    shortTitle: "LTMU Website",
    course: "Front-End Programming",
    category: "web",
    track: "web",
    kind: "backend",
    year: "2025",
    format: "Academic group project",
    summary:
      "A website for the university ping-pong club, with backend functionality for admin content management and member announcements.",
    cardText:
      "Worked on the admin dashboard backend, including homepage content editing and member announcements.",
    overview:
      "LTMU is a website developed for the university ping-pong club. The project was completed by a four-person team, with separate frontend and backend repositories. The frontend was built with Next.js and React Bootstrap, while the backend used Node.js, Express.js, and MongoDB.",
    role: "Worked on the backend with one teammate, focusing on admin dashboard functionality and connecting the backend services to the main frontend.",
    contribution:
      "Implemented admin dashboard functionality for editing homepage content, including text and images. I also worked on an announcements feature that delivers organization updates to users and members through their account dashboards rather than the public homepage. The announcements feature was implemented but still had issues: read status was shared between accounts instead of being tracked separately, and account-role handling caused users to be logged in as admins. The broader backend work for other dashboard and page functions was not completed before the project deadline. I also worked with the team to connect the separate backend repository to the main frontend.",
    stack: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Bootstrap",
      "React Bootstrap",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],
    tools: ["Visual Studio Code", "Git", "GitHub"],
    features: [
      "Admin dashboard functionality for editing homepage text and images",
      "Announcements displayed in user and member account dashboards",
      "Separate frontend and backend repositories connected as one website",
    ],
    challenges:
      "The announcements feature still had account-level read-status and role-handling issues at the deadline. The planned backend coverage for other dashboard and page functions was also limited by the remaining development time.",
    repo: "https://github.com/Yandhizkia/uas_frontend_pingpong_backend",
    repositories: [
      {
        label: "Frontend repository",
        url: "https://github.com/Yandhizkia/uas_frontend_pingpong",
      },
      {
        label: "Backend repository",
        url: "https://github.com/Yandhizkia/uas_frontend_pingpong_backend",
      },
    ],
    demo: "",
    video: "",
    cover: "assets/projects/ltmu-pingpong/cover_project_ltmu.png",
    gallery: [
      {
        src: "assets/projects/ltmu-pingpong/gallery/homepage_website.png",
        alt: "Homepage",
        caption: "Homepage",
      },
      {
        src: "assets/projects/ltmu-pingpong/gallery/about_page.png",
        alt: "About Page",
        caption: "About Page",
      },
      {
        src: "assets/projects/ltmu-pingpong/gallery/event_page.png",
        alt: "Event Page",
        caption: "Event Page",
      },
      {
        src: "assets/projects/ltmu-pingpong/gallery/feedback_page.png",
        alt: "Feedback Page",
        caption: "Feedback Page",
      },
      {
        src: "assets/projects/ltmu-pingpong/gallery/admin_homepage.png",
        alt: "Admin Dashboard (Homepage) (My Contribution)",
        caption: "Admin Dashboard (Homepage) (My Contribution)",
      },
      {
        src: "assets/projects/ltmu-pingpong/gallery/admin_about_page.png",
        alt: "Admin Dashboard (About Page) (My Contribution)",
        caption: "Admin Dashboard (About Page) (My Contribution)",
      },
      {
        src: "assets/projects/ltmu-pingpong/gallery/admin_event_page.png",
        alt: "Admin Dashboard (Event Page) (My Contribution)",
        caption: "Admin Dashboard (Event Page) (My Contribution)",
      },
      {
        src: "assets/projects/ltmu-pingpong/gallery/admin_event_management.png",
        alt: "Admin Dashboard (Event Management) (My Contribution)",
        caption: "Admin Dashboard (Event Management) (My Contribution)",
      },
      {
        src: "assets/projects/ltmu-pingpong/gallery/admin_announcement_page.png",
        alt: "Admin Dashboard (Announcement) (My Contribution)",
        caption: "Admin Dashboard (Announcement) (My Contribution)",
      },
    ],
    screenshot: "",
  },
  {
    id: "bayar-in",
    title: "Bayar-In — E-Wallet Mobile Application",
    shortTitle: "Bayar-In",
    course: "Mobile Programming",
    category: "mobile",
    track: "other",
    kind: "mobile",
    year: "2025",
    format: "Academic group project",
    summary:
      "A mobile e-wallet application developed with Flutter and Dart for the Mobile Programming midterm project.",
    cardText:
      "Built the QRIS payment flow and persistent storage, with additional contributions to the app logo, team troubleshooting, and project presentation.",
    overview:
      "Bayar-In is a group e-wallet application developed for the Mobile Programming midterm project. The app includes payment, top-up, transfer, transaction history, and account features developed by different team members. My main responsibility was the payment flow and persistent storage.",
    role: "Responsible for the payment feature and persistent storage. Also created the shared GitHub repository, designed the application logo, helped troubleshoot team issues, and participated in recording the project presentation.",
    contribution:
      "Implemented the payment flow using the device camera through the image_picker package as a QRIS scanner. After scanning, users can enter a payment amount, review the payment details on a confirmation screen, and complete the payment. The app then displays a success notification. I also implemented persistent storage using shared_preferences so user data remains available after the application is closed or restarted. In addition, I created the project GitHub repository, designed the Bayar-In logo, helped troubleshoot errors encountered by teammates, and participated in recording the project presentation.",
    stack: ["Flutter", "Dart", "image_picker", "shared_preferences", "intl"],
    tools: ["Android Studio Emulator", "Visual Studio Code", "Git", "GitHub"],
    features: [
      "QRIS payment screen using the device camera through image_picker",
      "Payment amount input with the available balance displayed",
      "Payment confirmation before completing a transaction",
      "Success notification after payment",
      "Persistent local storage to keep user data available after the app is closed or restarted",
    ],
    challenges:
      "Building a clear payment sequence from QR scanning to amount entry and confirmation, while keeping the available balance visible. Another part of the work was ensuring user data remained accessible after the application was closed or restarted.",
    repo: "https://github.com/Yandhizkia/e_wallet_uts",
    repositories: [
      {
        label: "GitHub repository",
        url: "https://github.com/Yandhizkia/e_wallet_uts",
      },
    ],
    demo: "",
    video: "",
    cover: "assets/projects/bayar-in/cover_application_logo.png",
    gallery: [
      {
        src: "assets/projects/bayar-in/gallery/qris_scanner_simulation.png",
        alt: "QRIS Scanner Simulation (My Contribution)",
        caption: "QRIS Scanner Simulation (My Contribution)",
      },
      {
        src: "assets/projects/bayar-in/gallery/input_nominal_payment.png",
        alt: "Input Payment Screen (My Contribution)",
        caption: "Input Payment Screen (My Contribution)",
      },
      {
        src: "assets/projects/bayar-in/gallery/confirm_payment.png",
        alt: "Input Payment Screen (Confirm Payment) (My Contribution)",
        caption: "Input Payment Screen (Confirm Payment) (My Contribution)",
      },
      {
        src: "assets/projects/bayar-in/gallery/successfull_payment_snackbar.png",
        alt: "Successfull Payment Snackbar (My Contribution) and Homescreen",
        caption: "Successfull Payment Snackbar (My Contribution) and Homescreen",
      },
    ],
    screenshot: "",
  },
  {
    id: "chatbot-gns3",
    title: "Chatbot Network Topology Simulation",
    shortTitle: "GNS3 Chatbot Simulation",
    course: "Distributed Systems",
    category: "systems",
    track: "other",
    kind: "network",
    year: "2025",
    format: "Academic group project",
    summary:
      "A distributed-systems course project that simulated a chatbot client-server network using GNS3, Ubuntu Server, and VirtualBox.",
    cardText:
      "Designed the network topology with the team and completed the configuration of the network devices, including routing, NAT, firewall, and VPN.",
    overview:
      "This group project explored a chatbot client-server scenario in a virtual network. The topology included routers, a firewall, a server, client machines, and virtual machines running Ubuntu Server and Puppy Linux. The chatbot code was developed separately by another team member.",
    role: "Responsible for the network topology implementation and the configuration of all network devices. The three-person team divided the work between network configuration, Python chatbot programming, and the project report.",
    contribution:
      "Planned the network topology together with the other team members, then implemented it in GNS3 and handled the configuration of all network devices. This included IP addressing, subnetting, static routing, NAT, DHCP, DNS, firewall rules, and WireGuard VPN. I also configured the Ubuntu Server and Puppy Linux environments used in the simulation. The Python chatbot server and client were developed by a teammate, while another teammate focused on the report. All three of us participated in the project presentation video.",
    stack: [
      "Ubuntu Server 24.04",
      "Puppy Linux Bookworm",
      "Static Routing",
      "Subnetting",
      "NAT",
      "DHCP",
      "DNS",
      "iptables",
      "UFW",
      "WireGuard VPN",
    ],
    tools: ["GNS3", "Oracle VM VirtualBox"],
    features: [
      "Multi-router network topology with separate network segments",
      "IP addressing, subnetting, and static routing configuration",
      "NAT, DHCP, DNS, and firewall configuration",
      "WireGuard VPN gateway configuration",
      "Ubuntu Server and Puppy Linux virtual machines for the server and client environment",
    ],
    challenges:
      "The topology was successfully connected during development, including the day before the presentation. However, unexpected connectivity issues occurred on the presentation day. The chatbot module was developed by a teammate and is not included as my individual contribution.",
    repo: "",
    repositories: [],
    demo: "",
    video: "https://youtu.be/4XSCVOZ7ugI",
    cover: "assets/projects/chatbot-gns3/cover_project_chatbot_simulation.png",
    gallery: [
      {
        src: "assets/projects/chatbot-gns3/gallery/gns3_network_topology.png",
        alt: "GNS3 network topology",
        caption: "GNS3 network topology",
      },
      {
        src: "assets/projects/chatbot-gns3/gallery/router_ip_addressing.png",
        alt: "Router Ip Addressing",
        caption: "Router Ip Addressing",
      },
      {
        src: "assets/projects/chatbot-gns3/gallery/router_static_routing.png",
        alt: "Static Routing on Router",
        caption: "Static Routing on Router",
      },
      {
        src: "assets/projects/chatbot-gns3/gallery/ubuntu_router_firewall.png",
        alt: "Ubuntu Router Firewall Configuration",
        caption: "Ubuntu Router Firewall Configuration",
      },
      {
        src: "assets/projects/chatbot-gns3/gallery/ubuntu_router_NAT.png",
        alt: "Ubuntu Router NAT Configuration",
        caption: "Ubuntu Router NAT Configuration",
      },
      {
        src: "assets/projects/chatbot-gns3/gallery/ubuntu_router_VPN.png",
        alt: "Ubuntu Router VPN Configuration",
        caption: "Ubuntu Router VPN Configuration",
      },
    ],
    screenshot: "",
  },
  {
    id: "platformer-2d",
    title: "2D Platformer Adventure Mobile",
    shortTitle: "2D Platformer",
    course: "Mobile Programming",
    category: "game",
    track: "gamedev",
    kind: "game2d",
    year: "",
    format: "Individual academic project",
    summary:
      "A solo 2D mobile platformer prototype developed with Unity 6.0, featuring player movement, combat, enemies, moving platforms, and coin collection.",
    cardText:
      "Built the core gameplay as an individual project, including layered Tilemap levels, player controls and animations, shooting, enemies, moving platforms, and a coin score counter.",
    overview:
      "2D Platformer Adventure Mobile was developed individually for the Mobile Programming final project. The goal was to build a playable platformer prototype with core gameplay mechanics rather than a fully polished game. The project used spritesheet assets and starter C# scripts provided by the lecturer. I selected and adjusted the scripts to fit the gameplay, and used Unity tools to slice the spritesheet into individual sprites.",
    role: "Developed the game individually, assembling the level, player mechanics, enemies, obstacles, moving platforms, and basic gameplay UI. The project used course-provided assets and starter scripts, which I configured and modified where needed rather than writing every system from scratch.",
    contribution:
      "Created the 2D level using Unity Tilemap, arranging the background and environment on separate layers. Imported the lecturer-provided spritesheet and used Unity’s sprite-slicing tools to split it into individual sprites. Selected animation frames for the player’s Idle and Walk states and organized them in the Animator. Configured player movement and animation through C# scripts, added a shooting mechanic, and set up collision-based player death when touching enemies or obstacles. Some enemies could be defeated by shooting, while others acted as hazards. I also created a horizontally moving platform using a Tilemap object and a movement script, added a mobile joystick using an imported Unity Standard Assets package, and implemented a coin score counter and coin-collection sound effect. The scripts and assets were provided by the lecturer and were adjusted or configured for this project.",
    stack: [
      "Unity 6.0",
      "C#",
      "Unity Tilemap",
      "Unity Animator",
      "Unity Sprite Editor",
      "Unity Standard Assets (Mobile Joystick)",
    ],
    tools: ["Visual Studio Code"],
    features: [
      "Mobile joystick controls for player movement",
      "Player Idle and Walk animations configured with Unity Animator",
      "Player shooting mechanic",
      "Enemies with different behaviors, including shootable enemies and hazards",
      "Collision-based player death when touching enemies or obstacles",
      "Horizontally moving platform",
      "Coin collection, score counter, and coin sound effect",
    ],
    challenges:
      "A level-clear UI was planned but could not be completed within the available time. I attempted to add it close to the deadline, but it remained unstable, so I removed it from the final project rather than include a broken feature.",
    repo: "",
    repositories: [],
    demo: "",
    video: "https://youtu.be/qU-vvQIPFhc",
    cover: "assets/projects/platformer-2d/cover_project_platformer2d.png",
    gallery: [
      {
        src: "assets/projects/platformer-2d/gallery/level_design_layer_1.png",
        alt: "Level Design First Layer",
        caption: "Level Design First Layer",
      },
      {
        src: "assets/projects/platformer-2d/gallery/level_design_layer_2.png",
        alt: "Level Design Second Layer",
        caption: "Level Design Second Layer",
      },
      {
        src: "assets/projects/platformer-2d/gallery/platformer_gameplay_layer_1.png",
        alt: "2D Platformer Gameplay (First Layer)",
        caption: "2D Platformer Gameplay (First Layer)",
      },
      {
        src: "assets/projects/platformer-2d/gallery/platformer_gameplay_layer_2.png",
        alt: "2D Platformer Gameplay (Second Layer)",
        caption: "2D Platformer Gameplay (Second Layer)",
      },
    ],
    screenshot: "",
  },
  {
    id: "zombie-bunker",
    title: "Zombie Bunker — Cardboard VR Shooter",
    shortTitle: "Zombie Bunker VR",
    course: "Essential Game Development",
    category: "game",
    track: "gamedev",
    kind: "game3d",
    year: "2025",
    format: "Unity VR game project",
    summary:
      "A 3D first-person zombie shooter designed for Google Cardboard VR using Unity 2019.4.41f2.",
    cardText:
      "A VR shooter project with weapon mechanics, zombie AI, player health, and wave progression.",
    overview:
      "Zombie Bunker is a first-person shooter designed for a Cardboard VR experience. It was developed with Unity 2019.4.41f2, using head orientation for aiming and controller input for gameplay actions.",
    role: "Worked on gameplay and game systems, including the weapon, player movement, zombie behavior, wave progression, and defeat flow.",
    contribution:
      "Implemented an automatic M4 firing mechanic with visual and audio effects, player movement based on head direction, zombie animation states, wave and spawn management, player health, and a restart flow after the player is defeated.",
    stack: ["Unity 2019.4.41f2", "C#", "Google Cardboard VR"],
    features: [
      "First-person aiming based on head orientation",
      "Automatic firing mechanic with weapon effects and sound",
      "Zombie AI states for walking, attacking, and dying",
      "Wave manager for spawning zombies and increasing difficulty",
      "Player health and restart flow after defeat",
    ],
    challenges:
      "Coordinating head-based aiming and movement with controller input, while keeping zombie animation states, wave progression, player health, and the restart flow working together.",
    repo: "",
    repositories: [],
    demo: "",
    video: "",
    cover: "assets/projects/zombie-bunker/cover_project_vr.png",
    gallery: [
      {
        src: "assets/projects/zombie-bunker/gallery/level_design_vr.png",
        alt: "Level Design Zombie Bunker",
        caption: "Level Design Zombie Bunker",
      },
      {
        src: "assets/projects/zombie-bunker/gallery/zombie_spawn_points.png",
        alt: "Zombie Spawn Points",
        caption: "Zombie Spawn Points",
      },
      {
        src: "assets/projects/zombie-bunker/gallery/zombie_bunker_gameplay.jpeg",
        alt: "Zombie Bunker Gameplay",
        caption: "Zombie Bunker Gameplay",
      },
    ],
    screenshot: "",
  },
  {
    id: "pandora-coven",
    title: "Pandora — Coven Map Recreation",
    shortTitle: "Coven Map",
    course: "Essential Game Development",
    category: "game",
    track: "gamedev",
    kind: "environment",
    year: "2025",
    format: "Midterm project · Individual Unity recreation",
    summary:
      "A Unity recreation of the Coven map from a room-escape field study, built from sketches made after the experience.",
    cardText:
      "Recreated the room layout from memory and used Unity ProBuilder to build walls, floors, tables, and other environment geometry.",
    overview:
      "This midterm project recreated the Coven map from a Pandora room-escape experience. Since phones and other devices were not allowed inside, I relied on memory and made paper sketches with a classmate after the session. I then used those sketches as references while building the map in Unity.",
    role: "Created the Unity environment based on observations and paper sketches made after the room-escape session.",
    contribution:
      "Used Unity ProBuilder to model the main environment elements, including walls, floors, tables, and other structures. Some additional assets and textures were found through search results and asset libraries such as Sketchfab and the Unity Asset Store.",
    stack: ["Unity 6.0", "ProBuilder"],
    features: [
      "Room layout reconstructed from memory after the field-study session",
      "Walls, floors, tables, and other structural elements modeled with ProBuilder",
      "Selected external assets and textures used for additional detail",
    ],
    challenges:
      "The main challenge was remembering the room sequence and layout without taking photos or using devices during the experience. Paper sketches made after the session became the reference for the Unity recreation.",
    assetsNote:
      "Some assets and textures were sourced from Sketchfab and the Unity Asset Store. Add the original asset links and confirm their attribution or license requirements before publishing the project publicly.",
    repo: "",
    repositories: [],
    externalLinks: [
      {
        label: "View project files",
        url: "https://drive.google.com/drive/folders/1iE2IsSf23RM1ed-f7S_a4HcFp1gR0CNO",
      },
    ],
    demo: "",
    video: "",
    cover: "assets/projects/pandora-coven/cover_project_pandora.png",
    gallery: [
      {
        src: "assets/projects/pandora-coven/gallery/start_room.png",
        alt: "Start Room Design",
        caption: "Start Room Design",
      },
      {
        src: "assets/projects/pandora-coven/gallery/tarrot_card_and_dagger_room.png",
        alt: "Tarrot Card and Dagger Room Design",
        caption: "Tarrot Card and Dagger Room Design",
      },
      {
        src: "assets/projects/pandora-coven/gallery/cauldron_room.png",
        alt: "Cauldron Room Design",
        caption: "Cauldron Room Design",
      },
      {
        src: "assets/projects/pandora-coven/gallery/cauldron_room_2.png",
        alt: "Cauldron Room Design (Cauldron Corner)",
        caption: "Cauldron Room Design (Cauldron Corner)",
      },
      {
        src: "assets/projects/pandora-coven/gallery/potion_and_dagger_room.png",
        alt: "Potion Making and Dagger Room Design",
        caption: "Potion Making and Dagger Room Design",
      },
      {
        src: "assets/projects/pandora-coven/gallery/final_room.png",
        alt: "Final Room Design",
        caption: "Final Room Design",
      },
    ],
    screenshot: "",
  },
];

window.PORTFOLIO_CONFIG = {
  name: "Yandhizkia Immanuela",
  initials: "YI",
  headline: "Front-End Developer | Back-End Developer",
  email: "yandhizkiai@gmail.com",
  phone: "+62 877-2049-2044",
  location: "Tangerang, Banten, Indonesia",
  github: "https://github.com/Yandhizkia",
  linkedin: "https://www.linkedin.com/in/yandhizkia-immanuela-9161b6447/",
  cvUrl: "assets/CV ATS Yandhizkia Immanuela.pdf",
  university: "Tarumanagara University",
  degree: "Bachelor of Computer Science (Informatics Engineering)",
  gpa: "3.53/4.00",
  studyPeriod: "2024–Present",
};

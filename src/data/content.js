/**
 * Single source of truth for all portfolio content.
 * Edit here — components only render what this file exports.
 */

export const identity = {
  name: 'Aditya Shukla',
  role: 'Founder & Lead Roboticist — ThinkNest',
  statement:
    'Bringing innovation at the intersection of AI and Robotics — engineering systems that solve real-world problems.',
  bio: 'Specializing in Robotics, Mechatronics and AI. Dedicated to building accessible, scalable hardware-software solutions that address real-world environmental, agricultural and social challenges.',
  meta: 'AGE 17 · SILVASSA, DNH — INDIA · CLASS 12 · PCM-CS',
  email: 'adityashukla832@gmail.com',
  emailOrg: 'india.thinknest@gmail.com',
  linkedin: 'https://linkedin.com/in/adityaou',
  linkedinHandle: 'in/adityaou',
  instagram: 'https://instagram.com/krishimitra.india',
  instagramHandle: '@krishimitra.india',
};

export const bootLines = [
  '> initializing systems...',
  '> loading mission: "hardware for the real world"',
  '> operator: ADITYA_SHUKLA · status: ONLINE',
];

/* Skills rendered as a Bill of Materials — ref designators like a real BOM. */
export const arsenal = [
  {
    id: 'A',
    title: 'Robotics & Hardware',
    subtitle: 'HARDWARE & EMBEDDED',
    prefix: 'R',
    modules: [
      'Computer Vision',
      'Sensor Fusion',
      'Mechatronics',
      'IoT Systems',
      'Raspberry Pi',
      'Arduino',
      'ESP8266',
      'Embedded C',
      'PCB Design (Basics)',
      'ROS — Robot Operating System',
    ],
  },
  {
    id: 'B',
    title: 'Software & AI / ML',
    subtitle: 'SOFTWARE & INTELLIGENCE',
    prefix: 'S',
    modules: [
      'Python',
      'C++',
      'MERN Stack',
      'Edge Computing Architecture',
      'Spatial Mapping',
      'OpenCV',
      'TensorFlow / PyTorch (Basics)',
      'Linux / Ubuntu Environments',
    ],
  },
];

export const projects = [
  {
    code: 'PRJ.01',
    name: 'KrishiMitra',
    tagline: 'Autonomous AI-Powered Agricultural Rover',
    status: 'FLAGSHIP',
    featured: true,
    description:
      'Architected an autonomous smart-farming rover that fuses LiDAR, webcams and spatial mapping to navigate complex field topographies. Onboard AI modules run real-time plant-disease detection, soil-health monitoring and edge-computed yield optimization — no cloud required in the field.',
    stack: ['LiDAR', 'Spatial Mapping', 'Edge AI', 'OpenCV', 'Raspberry Pi', 'Sensor Fusion'],
  },
  {
    code: 'PRJ.02',
    name: 'Divya Drishti',
    tagline: 'AI Smart Glasses for Visual Accessibility',
    status: 'DEPLOYED',
    description:
      'A wearable edge-AI system delivering real-time spatial awareness, dynamic obstacle detection and OCR. Its integrated voice assistant, "Drishti AI", translates visual terrain data into continuous auditory guidance for blind and low-vision users.',
    stack: ['Edge AI', 'OCR', 'Obstacle Detection', 'Voice Interface', 'Wearable Hardware'],
  },
  {
    code: 'PRJ.03',
    name: 'EcoClean',
    tagline: 'Gamified AI Waste Management Platform',
    status: 'DEPLOYED',
    description:
      'An interactive ecosystem of QR-enabled smart bins that verifies proper waste disposal through geolocation authentication and AI image recognition, wrapped in a scalable reward architecture with live leaderboards.',
    stack: ['AI Image Recognition', 'Geolocation Auth', 'QR Systems', 'MERN', 'Gamification'],
  },
  {
    code: 'PRJ.04',
    name: 'PotHole Filler X',
    tagline: 'Autonomous Road Repair Rover',
    status: 'CONCEPT',
    description:
      'An AI-driven rover that detects road degradation with computer vision and calculates required fill volumes automatically. Designed the theoretical mechatronic framework for automated material deposition.',
    stack: ['Computer Vision', 'Volume Estimation', 'Mechatronics', 'Autonomy'],
  },
  {
    code: 'PRJ.05',
    name: 'AgriTech',
    tagline: 'IoT Farm Monitoring & Automation',
    status: 'DEPLOYED',
    description:
      'An IoT sensor network deployed in agricultural settings to monitor environmental parameters in real time. Sensor telemetry feeds a central dashboard that triggers automated irrigation on threshold events.',
    stack: ['IoT', 'ESP8266', 'Telemetry', 'Dashboard', 'Automated Irrigation'],
  },
  {
    code: 'PRJ.06',
    name: 'Sanjeevani AI',
    tagline: 'Rural Telemedicine Platform',
    status: 'DEPLOYED',
    description:
      'A digital healthcare platform designed for elderly and rural demographics — an AI-assisted diagnostic interface provides preliminary medical guidance and medication tracking where doctors are hours away.',
    stack: ['AI Diagnostics', 'MERN', 'Accessibility UX', 'Medication Tracking'],
  },
];

/* tier: 'gold' = 1st / Best, 'silver' = 2nd, 'note' = recognition / showcase */
export const awards = [
  {
    year: '2026',
    title: 'Government Recognition — IAS Collector, DNH',
    detail: 'Presented technical models; received official appreciation and strategic discussions for project funding.',
    tier: 'note',
  },
  {
    year: '2026',
    title: 'RBVP — 2nd Position',
    detail: 'Continued innovation on KrishiMitra.',
    tier: 'silver',
  },
  {
    year: '2026',
    title: 'VBYLD Innovation Track — 2nd Position',
    detail: 'Outstanding technical innovation, KrishiMitra.',
    tier: 'silver',
  },
  {
    year: '2026',
    title: 'Excellence Award — Mount Litera Zee School',
    detail: 'Recognized for outstanding technical performance.',
    tier: 'note',
  },
  {
    year: '2025',
    title: 'RBVP — 1st Position',
    detail: 'Technical excellence, Divya Drishti.',
    tier: 'gold',
  },
  {
    year: '2025',
    title: 'Hackathon Jr. — Best Web Development',
    detail: 'Awarded for Sanjeevani AI.',
    tier: 'gold',
  },
  {
    year: '2025',
    title: 'Lionite Mindspace — 2nd Position',
    detail: 'Divya Drishti.',
    tier: 'silver',
  },
  {
    year: '2025',
    title: 'CBSE Skill Expo, Mumbai',
    detail: 'Represented ThinkNest, showcasing KrishiMitra.',
    tier: 'note',
  },
  {
    year: '2024',
    title: 'RBVP — 2nd Position',
    detail: 'AgriTech and PotHole Filler X prototypes.',
    tier: 'silver',
  },
];

export const education = [
  {
    label: 'CURRENT',
    title: 'Mount Litera Zee School, Naroli',
    detail: 'CBSE Board · Stream: PCM — Computer Science · Class 12',
  },
  {
    label: 'TRAJECTORY',
    title: 'Mechatronics Engineering Candidate',
    detail: 'Preparing for SAT and national engineering entrance examinations (JEE Mains / BITSAT).',
  },
];

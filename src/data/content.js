export const hero = {
  name: 'Ganesh A',
  title: 'Agentic AI Developer',
  tagline:
    'I build thoughtful, performant web experiences with a focus on clean architecture and delightful UX.',
};

export const about = {
  bio: {
    name: 'Ganesh A',
    role: 'Agentic AI Developer',
    summary: '',
  },
  skills: {
    languages: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Dart', icon: 'dart' },
      { name: 'C', icon: 'c' },
      { name: 'SQL', icon: 'sql' },
    ],
    frameworks: [
      {
        label: '.js',
        items: [
          { name: 'Node.js', icon: 'node' },
          { name: 'Express', icon: 'express' },
          { name: 'React', icon: 'react' },
        ],
      },
      {
        label: 'Mobile',
        items: [{ name: 'Flutter' }],
      },
      {
        label: 'Java',
        items: [{ name: 'Spring Boot', icon: 'spring' }],
      },
      {
        label: 'AI',
        items: [
          { name: 'LangChain' },
          { name: 'LangGraph' },
          { name: 'MCP' },
          { name: 'A2A' },
          { name: 'Langfuse' },
        ],
      },
      {
        label: 'ML / Deep Learning',
        items: [{ name: 'Deep Learning' }, { name: 'NLP' }],
      },
    ],
    tools: [
      { name: 'Git', icon: 'git' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Cisco Packet Tracer' },
      { name: 'AWS Cloud' },
      { name: 'Microsoft Copilot Studio' },
      { name: 'Infosys Agentic Foundry' },
      { name: 'Claude Code' },
    ],
  },
  experience: [
    {
      role: 'Internship Trainee',
      company: 'Smackcoders · Full-time',
      period: 'Jul 2025 - Aug 2025 · 2 mos',
      location: 'Tirunelveli, Tamil Nadu, India · On-site',
      highlights: [
        'Contributed Node.js integrations across multiple modules.',
        'Worked with real-time databases and end-to-end API workflows.',
        'Tested and managed APIs using Postman.',
      ],
    },
    {
      role: 'Intern',
      company: 'Pulsars · Full-time',
      period: 'Jul 2023 - Aug 2023 · 2 mos',
      location: 'Chennai, Tamil Nadu, India · On-site',
      highlights: [
        'Applied circuit design concepts in practical assignments.',
        'Designed a bridge wave rectifier and thermistor-based cooling system.',
        'Explored PCB layout workflows and smart vending machine products.',
      ],
    },
    {
      role: 'Intern',
      company: 'Cisco Networking Academy · Apprenticeship',
      period: 'May 2023 - Jul 2023 · 3 mos',
      location: 'Remote',
      highlights: [
        'Built networking topologies using Packet Tracer.',
        'Learned routing, switching, and device connectivity fundamentals.',
      ],
    },
  ],
  achievements: [
    'Qualified the TRUST (Tamil Nadu Rural Search Talent) Examination, demonstrating strong analytical and problem-solving ability.',
    'Received the "Best Student Award" for academic excellence (2023-2024), presented by The Institution of Engineers.',
    'Recognized among the Top 100 teams at Niral Thiruvizha 2.0 (Tamil Nadu State Level Hackathon) for project presentation and innovation.',
  ],
  certifications: [
    {
      title: 'Microsoft Copilot Studio Fundamentals',
      issuer: 'Microsoft',
      year: '2026',
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'Amazon Web Services',
      year: '2025',
    },
    {
      title: 'CCNAv7: Introduction to Networks; Switching, Routing & Wireless Essentials',
      issuer: 'Cisco Networking Academy',
      year: '2024',
    },
  ],
  publications: [
    {
      title: 'Autonomous Passenger Counting And Tracking System',
      venue:
        'IEEE 2025 International Conference on Data Science, Agents & Artificial Intelligence (ICDSAAI) · May 29, 2025',
      link: 'https://ieeexplore.ieee.org/document/11011735',
      description:
        'The above research paper is the evidence of the hard work, dedication and passion towards our project "The Third Eye" - A smart bus tracking application. This is the first paper that we published.',
    },
    {
      title: 'Advanced Transportation System Using Raspberry Pi, Open CV and Flutter',
      venue:
        'IEEE (2025 International Conference on Data Science and Business Systems (ICDSBS), SRM University of Science & Technology) · Jun 20, 2025',
      link: 'https://ieeexplore.ieee.org/document/11031840',
      description:
        'This is the 2nd paper that we published in IEEE on the behalf of our project "The Third Eye" - A Smart Bus Tracking Application',
    },
  ],
};

export const projects = [
  {
    title: 'AI Invoice Auditor',
    subtitle: 'An Autonomous AI Invoice Auditor System',
    problem:
      'Developed an end-to-end autonomous AI Invoice Auditor using multi-agent orchestration for intelligent invoice processing.',
    solution:
      'Designed graph-based workflows with tool integration and agent-to-agent communication. Implemented multilingual extraction, business rule validation, anomaly detection, automated reporting, and a secure RAG-powered semantic search + Q&A layer with observability and Responsible AI governance.',
    tech: [
      'LangGraph',
      'Google ADK',
      'MCP',
      'FastAPI',
      'LLMs',
      'RAG',
      'Vector Store',
      'LangFuse',
      'Streamlit',
    ],
    role: 'AI Systems Developer',
    impact:
      'Built a complete invoice pipeline (ingestion -> extraction -> translation -> validation -> reporting) with production-style monitoring and evaluation workflows.',
    responsibilities: [
      'Designed and implemented graph-based multi-agent workflows with external tool integration through MCP and agent-to-agent communication using Google ADK.',
      'Developed the complete invoice pipeline using FastAPI and LLM-driven processing.',
      'Built a RAG architecture with vector store integration for semantic retrieval and contextual invoice querying.',
      'Implemented monitoring, tracing, and evaluation using LangFuse, and built an interactive user interface with Streamlit.',
    ],
  },
  {
    title: 'THIRD EYE',
    subtitle: 'An Autonomous Passenger Counting And Tracking System',
    problem:
      'Developed an AI-driven passenger counting and tracking system using computer vision, with real-time seat availability updates and GPS-based live location tracking.',
    solution:
      'Integrated backend services with a Flutter mobile application for seamless synchronization of passenger count, route updates, and driver information.',
    tech: ['OpenCV', 'Python', 'REST APIs', 'Flutter', 'Firebase Realtime Database', 'GPS'],
    role: 'Computer Vision & Backend Developer',
    impact:
      'Enabled accurate live passenger analytics, seat availability updates, and route tracking through real-time backend-mobile data flow.',
    responsibilities: [
      'Implemented real-time passenger detection and counting using OpenCV for video stream processing.',
      'Developed RESTful APIs to connect backend services with a Flutter mobile application.',
      'Integrated Firebase Realtime Database for live seat availability, driver details, and route updates.',
      'Enabled accurate live tracking and synchronization using GPS data integration.',
    ],
  },
];

export const socials = [
  { name: 'LinkedIn', href: 'https://linkedin.com/in/ganesh-a-874881227', icon: 'linkedin' },
  { name: 'GitHub', href: 'https://github.com/Ganesh-A-2004', icon: 'github' },
  { name: 'LeetCode', href: 'https://leetcode.com/u/Ganesh_coderpro/', icon: 'leetcode' },
  { name: 'Email', href: 'mailto:ganeshpathy2004@gmail.com', icon: 'email' },
];

export const navigation = [
  { label: 'About', href: 'about' },
  { label: 'Projects', href: 'projects' },
  { label: 'Contact', href: 'contact' },
];

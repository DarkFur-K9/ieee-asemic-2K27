import revantaLogo from '../assets/events/revanta.png';
import businessLogo from '../assets/events/business.png';
import aeronexLogo from '../assets/events/aeronex.png';
import itophosLogo from '../assets/events/itophos.png';
import msRahulPhoto from '../assets/aeronex/ms_rahul.png';
import dharshiniPhoto from '../assets/aeronex/dharshini.png';
import vethikaPhoto from '../assets/itophos/vethika.png';
import techsparkLogo from '../assets/events/techspark.png';
import rindhyaPhoto from '../assets/techspark/rindhya.png';
import sayuriPhoto from '../assets/techspark/sayuri.png';
import mbaDeptLogo from '../assets/business/mba_logo.png';
import parthasarathyPhoto from '../assets/business/parthasarathy.png';
import indraPhoto from '../assets/business/indra_k.png';
import shakthiPhoto from '../assets/revanta/shakthi_shree.png';
import kavirajPhoto from '../assets/revanta/d_kaviraj.png';

/**
 * Centralized Technical Events Dataset
 * Strictly all-technical events across IEEE Societies and Departments.
 * Each event has unique routing slug, criteria, rounds, coordinator contacts, and Google Form URLs.
 */
export const eventsData = [
  {
    id: "revanta",
    name: "REVANTA 2027",
    tagline: "Rethink. Reengineer. Relaunch. — A Biotechnology Product Revival Challenge",
    logo: revantaLogo,
    leadSocietyId: "embs",
    leadSocietyName: "IEEE EMBS Student Chapter",
    departmentId: "biotech",
    departmentName: "Biotechnology (Life Sciences)",
    type: "Technical Event",
    participationType: "Individual or Team of 2–3 Members",
    fee: "Rs. 150",
    date: "21 January 2027 — 09:30 AM to 02:30 PM (IST)",
    venue: "Biotechnology Block (Offline)",
    deadline: "16 Jan 2027",
    maxTeams: 15,
    eligibility: "UG and PG students from life science department",
    prizes: "Winners: Rs. 1,000 | Runners: Rs. 750",
    shortDescription: "Analyze a commercial product that failed due to biological reasons, engineer a safer biological/technical fix, design a relaunch ad, and present its regulatory compliance plan.",
    detailedDescription: "REVANTA – Rethink. Reengineer. Relaunch. is a Biotechnology Product Revival Challenge organized by the IEEE EMBS Student Chapter, Jeppiaar Engineering College (Autonomous) [SB Code: 64691]. Participants will randomly select a commercial product that failed or left the market due to biological reasons. Teams must analyze the failure, propose a safer practical biological or technical fix, create a refined relaunch advertisement to win back public trust, and explain the basic legal and regulatory approvals (e.g., CDSCO, FSSAI, or safety testing) needed to relaunch safely.",
    objectives: [
      "Understand the exact biological root-cause behind a commercial product's market failure.",
      "Propose a practical, bio-safe engineering or biological fix.",
      "Craft a clear, honest relaunch advertisement to rebuild public trust.",
      "Map out essential legal and regulatory approvals (CDSCO, FSSAI, safety testing)."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Topic Allotment & Solution / PPT Preparation",
        duration: "10:00 AM – 12:00 PM",
        description: "Random allotment of failed commercial products (no swaps allowed), followed by research, designing the biological/technical fix, creating the relaunch ad, and building a 6–8 slide PPT."
      },
      {
        roundNumber: 2,
        title: "Live PPT Presentation & Jury Q&A",
        duration: "12:45 PM – 02:30 PM",
        description: "Teams present their 6–8 slide PPT (submitted before 12:15 PM) to the judging panel: 5 minutes presentation + 2 minutes Q&A."
      }
    ],
    rules: [
      "Students can participate individually or in teams of 2–3 members (Maximum 15 teams).",
      "Products will be assigned randomly during the topic selection slot; topic swaps are not allowed.",
      "Keep the presentation simple (6–8 slides) covering failure reason, new solution, relaunch ad, and legal steps.",
      "Teams may use PowerPoint, Canva, or Google Slides. Copied or plagiarised content will lead to disqualification.",
      "Submit the final PPT before 12:15 PM. Each team gets 5 minutes to present and 2 minutes for Q&A.",
      "The judges' decision will be final and binding."
    ],
    evaluationCriteria: [
      "Biological Root-Cause Analysis (30%)",
      "Solution Feasibility & Bio-Safety (30%)",
      "Refined Advertisement (20%)",
      "Presentation & Q&A (20%)"
    ],
    customContacts: {
      studentLeads: [
        { name: "Shakthi Shree M", phone: "8838647020", email: "shakthishree020907@gmail.com", photo: shakthiPhoto },
        { name: "D Kaviraj", phone: "9345458497", email: "dkaviraj6501@gmail.com", photo: kavirajPhoto }
      ]
    },
    theme: {
      heroBg: "from-[#0B1F3A] via-[#0F2942] to-[#083344]",
      accentText: "text-cyan-400",
      badgeClass: "bg-cyan-600 text-white",
      buttonClass: "bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 shadow-cyan-600/30",
      iconBg: "bg-cyan-50 text-cyan-700",
      dotBg: "bg-cyan-600"
    },
    googleFormUrl: "https://forms.gle/Jequ3CrTKdhCfzG6A",
    isPlaceholder: false
  },
  {
    id: "business",
    name: "BUSINESS — Interactive Business & Management Challenge",
    tagline: "Pitch It | Plan It | Lead It",
    logo: businessLogo,
    departmentLogo: mbaDeptLogo,
    leadSocietyId: "ieee-sb",
    leadSocietyName: "IEEE SB JEC (Independent Event)",
    departmentId: "mba",
    departmentName: "Department of MBA",
    type: "Technical Event",
    participationType: "Team of 2–3 Members",
    fee: "Rs. 100 (IEEE) | Rs. 150 (Non-IEEE)",
    date: "20 January 2027 — 09:00 AM to 02:00 PM (IST)",
    venue: "ECE Seminar Hall, Jeppiaar Engineering College (Autonomous)",
    deadline: "17 January 2027",
    maxTeams: null,
    eligibility: "MBA students only",
    prizes: "Medals for winners (No cash prizes)",
    shortDescription: "BUSINESS is an interactive business and management challenge in two rounds. Teams first pitch and sell a product to the judges, then solve a real-world business case in a boardroom-style presentation, each member leading a role.",
    detailedDescription: "BUSINESS, organised independently by IEEE SB JEC [SB Code: 64691] in collaboration with the Department of Master of Business Administration (MBA) as part of ASEMIC 2K27, is a one-day challenge that tests selling skills, strategic thinking, and leadership. In Round 1 (Sell It) every team is given a product and must convince the judges, who visit each team, to buy it. In Round 2 (Boardroom Challenge) teams get a case study of a company facing a problem with a fixed budget, discuss for 15 minutes, and present their solution to the judges with each member speaking from a leadership role such as CEO, CFO, or Marketing Head.",
    objectives: [
      "Two rounds in one day: Round 1 \"Sell It\" and Round 2 \"Boardroom Challenge\".",
      "Round 1: pitch a product and persuade the judges, who visit each team.",
      "Round 2: solve a business case in 15 minutes and present it, with each member leading a role (CEO, CFO, Marketing Head, etc.).",
      "Open to MBA students; Rs. 100 registration fee per team; medals for winners."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Sell It (Product Pitch)",
        duration: "10:00 AM – 12:15 PM",
        description: "Each team is given a product and must convince the judges, who visit each team, to buy it."
      },
      {
        roundNumber: 2,
        title: "Boardroom Challenge (Case Study)",
        duration: "12:15 PM – 02:00 PM",
        description: "Case study handed out (15 minutes discussion, lunch break 12:45–01:30 PM), followed by boardroom-style presentations (01:30–02:00 PM) with each member leading a role (CEO, CFO, Marketing Head, etc.), and winners announced."
      }
    ],
    agenda: [
      { time: "09:00 AM – 09:30 AM", session: "Registration and reporting" },
      { time: "09:30 AM – 10:00 AM", session: "Welcome and guest introduction" },
      { time: "10:00 AM – 12:15 PM", session: "Round 1 – Sell It (each team pitches a product; judges visit each team)" },
      { time: "12:15 PM – 12:45 PM", session: "Round 2 – Boardroom Challenge begins (case study handed out, 15 minutes discussion)" },
      { time: "12:45 PM – 01:30 PM", session: "Lunch break" },
      { time: "01:30 PM – 02:00 PM", session: "Round 2 continues (team presentations) and winners announced" }
    ],
    rules: [
      "Participation is open to MBA students only; each team must register through the registration form and pay Rs. 100.",
      "Teams must report on time; late teams may be disqualified.",
      "Round 1: each team is given a product and must sell it to the judges, who visit the team.",
      "Round 2: each team gets a case study and 15 minutes to discuss; every member takes a leadership role (CEO, CFO, Marketing Head, etc.) and presents before the judges.",
      "Every team member must take part in the presentation.",
      "Teams must maintain discipline and professional conduct; malpractice leads to disqualification.",
      "The decision of the judges is final."
    ],
    evaluationCriteria: [
      "Round 1 — Product pitch and persuasion (30%)",
      "Round 1 — Communication and confidence (25%)",
      "Round 1 — Creativity (25%)",
      "Round 1 — Handling judges' questions (20%)",
      "Round 2 — Problem analysis (25%)",
      "Round 2 — Feasibility of solution and budget use (25%)",
      "Round 2 — Role-based contribution and teamwork (25%)",
      "Round 2 — Presentation and Q&A (25%)"
    ],
    juryMembers: [
      {
        name: "T.R. Parthasarathy",
        designation: "Founder & CEO",
        organization: "Hustle Minds Solutions Private Limited",
        expertise: "Cybersecurity, Industrial Intelligence and Compliance Technology",
        since: "Company running since 2016",
        photo: parthasarathyPhoto,
        linkedin: "https://www.linkedin.com/in/parthasarathytr"
      }
    ],
    customContacts: {
      studentLeads: [
        { name: "Indra K", role: "Student Event Lead", phone: "9600563747", email: "indrakannan19@gmail.com", photo: indraPhoto }
      ]
    },
    googleFormUrl: "https://forms.gle/KPkmkRj1A4agXmsw9",
    isPlaceholder: false
  },
  {
    id: "aeronex",
    name: "AERONEX",
    tagline: "Beyond limit, Beyond atmosphere",
    logo: aeronexLogo,
    leadSocietyId: "comsoc",
    leadSocietyName: "IEEE ComSoc Student Chapter",
    departmentId: "aerospace",
    departmentName: "Department of Aerospace Engineering",
    type: "Technical Event",
    participationType: "Team of 2–3 Members",
    fee: "Rs. 100 (IEEE) | Rs. 150 (Non-IEEE)",
    date: "20 January 2026 — 08:30 AM to 02:00 PM (IST)",
    venue: "IEEE Classroom, Bank Building (Offline)",
    deadline: "19 January 2026",
    maxTeams: 15,
    eligibility: "UG (all departments), especially Aerospace & Aviation Mechanics",
    prizes: "Winner: Rs. 1,000 | Runner-up: Rs. 0",
    shortDescription: "AERONEX is an exciting aerospace challenge that tests participants' analytical thinking, problem-solving abilities and technical knowledge. Through three engaging rounds, participants will analyse aerospace crisis scenarios, identify root causes and propose innovative engineering solutions.",
    detailedDescription: "AERONEX is an exciting aerospace challenge organized by IEEE ComSoc Student Chapter [SB Code: 64691] in collaboration with the Department of Aerospace Engineering. Through three engaging rounds — Mission Alert, Black Box, and Mission Control — participants analyse aerospace crisis scenarios, evaluate technical clues and data to identify root causes, and present innovative engineering solutions with technical justifications.",
    objectives: [
      "Identify main problems, possible causes, and risks from aerospace crisis scenarios.",
      "Analyse technical clues and data to pinpoint root causes and propose feasible solutions.",
      "Present proposed solutions with clear technical explanations and justifications."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Mission Alert",
        duration: "TBA",
        description: "Identify the main problem, possible causes and risks from a given aerospace crisis scenario."
      },
      {
        roundNumber: 2,
        title: "Black Box",
        duration: "TBA",
        description: "Analyse technical clues and data to find the root cause and propose a feasible solution."
      },
      {
        roundNumber: 3,
        title: "Mission Control",
        duration: "11:00 AM – 11:30 AM",
        description: "Present your proposed solution with technical explanations and justifications."
      }
    ],
    agenda: [
      { time: "9:30 AM – 9:45 AM", session: "Inauguration and Welcome Address" },
      { time: "9:45 AM – 10:15 AM", session: "Round 1 – Mission Alert" },
      { time: "10:15 AM – 10:30 AM", session: "Break" },
      { time: "10:30 AM – 11:00 AM", session: "Round 2 – Black Box" },
      { time: "11:00 AM – 11:30 AM", session: "Round 3 – Mission Control" },
      { time: "11:30 AM – 12:30 PM", session: "Lunch" },
      { time: "12:30 PM – 2:00 PM", session: "Final Round – Mission Rescue, Results and Vote of Thanks" }
    ],
    rules: [
      "Open to students from all departments.",
      "Team size: 2–4 members per team.",
      "Registration fee: ₹100 per team.",
      "Each team will be assigned one aerospace crisis scenario: aircraft engine failure during flight, satellite communication blackout, rocket launch failure, or spacecraft running out of fuel.",
      "Participants must analyse the provided case studies, technical diagrams and clue sheets and complete each round within the allotted time.",
      "Solutions must be original, technically justified and realistic. Plagiarism is not allowed.",
      "Participants must submit a written analysis and present their proposed solutions.",
      "Teams must adapt their solutions to unexpected crisis updates and mission constraints.",
      "The event will be conducted completely offline. No internet, Wi-Fi or network access is required.",
      "Judges' decisions will be final."
    ],
    evaluationCriteria: [
      "Problem identification (15)",
      "Technical analysis (25)",
      "Root cause identification (15)",
      "Innovation and feasibility (20)",
      "Presentation skills (15)",
      "Jury interaction (10)"
    ],
    juryMembers: [
      {
        name: "Mr. MS Rahul",
        designation: "Founder",
        organization: "Aeroin Space Tech Pvt Ltd",
        photo: msRahulPhoto,
        linkedin: "https://www.linkedin.com/in/ragulms"
      }
    ],
    customContacts: {
      studentLeads: [
        { name: "Dharshini S", role: "Student Event Lead (AIML)", phone: "7019996190", email: "dharshini0457@gmail.com", photo: dharshiniPhoto }
      ]
    },
    googleFormUrl: "https://forms.gle/s46Ny5H9WeofRfxA6",
    isPlaceholder: false
  },
  {
    id: "itophos",
    name: "ITOPHOS",
    tagline: "The Convergence of Light and Technology",
    logo: itophosLogo,
    leadSocietyId: "photonics",
    leadSocietyName: "IEEE Photonics Society",
    departmentId: "it",
    departmentName: "Department of Information Technology",
    type: "Technical Event",
    participationType: "Team of 2–4 Members",
    fee: "Rs. 100 (IEEE) | Rs. 150 (Non-IEEE) | Free (School)",
    date: "20 January 2027 — 09:30 AM to 02:30 PM (IST)",
    venue: "Chamber 3 & IT Lab (Offline)",
    deadline: "18 January 2027",
    maxTeams: null,
    eligibility: "UG/PG College Students (LIGHT TO TECH) & Open to School Students (LYTE BYTE)",
    prizes: "Winner: Rs. 1,000 (LIGHT TO TECH) | Certificates (LYTE BYTE)",
    shortDescription: "ITOPHOS brings together Photonics and Information Technology through two parallel offline tracks: LIGHT TO TECH (college innovation challenge) and LYTE BYTE (school coding & photonics challenge).",
    detailedDescription: "ITOPHOS — The Convergence of Light and Technology, organized by IEEE Photonics Society in collaboration with the Department of Information Technology, hosts two parallel tracks: LIGHT TO TECH (for UG/PG students to build working digital solutions for Photonics challenges) and LYTE BYTE (a three-round Python, optics, and case-study challenge for Class 11 & 12 school students).",
    objectives: [
      "Develop coding, analytical thinking, and problem-solving skills.",
      "Introduce students to fundamental Photonics and optical concepts.",
      "Encourage IT-based solutions to real-world Photonics challenges.",
      "Promote creativity, teamwork, and technical presentation skills."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "LIGHT TO TECH — College Track (UG & PG)",
        duration: "10:30 AM – 02:00 PM",
        description: "Team-based innovation challenge: Problem Allocation, Solution Development, 7-min PPT Presentation, 5-min Offline Digital Demo, and 2-min Q&A."
      },
      {
        roundNumber: 2,
        title: "LYTE BYTE — School Track",
        duration: "10:30 AM – 02:00 PM",
        description: "Three compulsory non-elimination rounds: Round 1 Codecracker (coding challenge), Round 2 Photon Detective (matching cards), and Round 3 Photon Case Files (case study)."
      }
    ],
    agenda: [
      { time: "09:30 AM – 10:00 AM", session: "Inauguration and welcome address" },
      { time: "10:00 AM – 10:15 AM", session: "Felicitation of the Guest of Honour" },
      { time: "10:15 AM – 10:30 AM", session: "Refreshment break" },
      { time: "10:30 AM – 12:45 PM", session: "Parallel sessions – both technical events (LIGHT TO TECH & LYTE BYTE)" },
      { time: "12:45 PM – 01:30 PM", session: "Lunch break" },
      { time: "01:30 PM – 02:00 PM", session: "Resumption and continuation of technical events" },
      { time: "02:00 PM – 02:30 PM", session: "Valedictory, results, prize distribution and vote of thanks" }
    ],
    rules: [
      "LIGHT TO TECH: Solution must address the assigned Photonics problem primarily using IT/digital implementation (hardware optional).",
      "LIGHT TO TECH: A functional offline digital prototype, simulation, or software demo is mandatory (no internet available).",
      "LIGHT TO TECH: 7 min presentation + 5 min demonstration + 2 min Q&A. Disclose permitted AI-tool usage.",
      "LYTE BYTE: Open to Class 11 & 12 students. All three rounds are compulsory with no elimination; internet & external help prohibited.",
      "The judges' and organisers' decisions are final."
    ],
    evaluationCriteria: [
      "Relevance to assigned Photonics problem",
      "Innovation & creativity",
      "Technical implementation & offline working demo",
      "Presentation & Q&A clarity"
    ],
    customContacts: {
      studentLeads: [
        { name: "Vethika T", role: "Student Event Lead", phone: "8778482827", email: "vethikaa07@gmail.com", photo: vethikaPhoto }
      ]
    },
    googleFormUrl: "https://forms.gle/yp2WMDnmCzNYqcei9",
    isPlaceholder: false
  },
  {
    id: "techspark",
    name: "TechSpark",
    tagline: "Decode. Develop. Dominate.",
    logo: techsparkLogo,
    leadSocietyId: "cs",
    leadSocietyName: "IEEE Computer Society",
    departmentId: "aiml",
    departmentName: "Department of Artificial Intelligence and Machine Learning",
    type: "Technical Event",
    participationType: "Team of 2–3 Members",
    fee: "Rs. 100 (IEEE) | Rs. 150 (Non-IEEE)",
    date: "20 January 2027 — 09:30 AM to 02:00 PM (IST)",
    venue: "EDC Lab (Offline)",
    deadline: "TBA",
    maxTeams: null,
    eligibility: "Engineering students",
    prizes: "Winner: Rs. 1,000",
    shortDescription: "A hands-on AI/ML competition where teams clean a messy dataset, debug a pre-built machine learning model, and build an AI-powered chatbot in three timed rounds.",
    detailedDescription: "TechSpark is a hands-on innovation and technical competition organized by the IEEE Computer Society / IEEE Student Branch, Jeppiaar Engineering College, with the Department of Artificial Intelligence and Machine Learning. Teams of 2–3 engineering students work through three rounds: cleaning and preprocessing an improper dataset, debugging a pre-built ML model, and integrating both to build an AI-powered chatbot.",
    objectives: [
      "Clean and preprocess an improper real-world dataset by fixing errors and inconsistencies.",
      "Debug and optimize a pre-built machine learning model using the cleaned data.",
      "Integrate both to build and demonstrate a functional AI-powered chatbot."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Dataset Cleaning and Preprocessing",
        duration: "09:45 AM – 10:15 AM",
        description: "Clean and preprocess the provided improper dataset by correcting errors and inconsistencies."
      },
      {
        roundNumber: 2,
        title: "Model Debugging & Refinement",
        duration: "10:30 AM – 11:15 AM",
        description: "Debug the given pre-built ML model and integrate the cleaned dataset."
      },
      {
        roundNumber: 3,
        title: "AI-Powered Chatbot Implementation",
        duration: "11:15 AM – 12:45 PM",
        description: "Develop and demonstrate a functional AI-powered chatbot using the corrected model and dataset."
      }
    ],
    agenda: [
      { time: "09:30 AM – 09:45 AM", session: "Inauguration, Guest of Honor & Event Description" },
      { time: "09:45 AM – 10:15 AM", session: "Round 1 – Dataset Cleaning and Preprocessing" },
      { time: "10:15 AM – 10:30 AM", session: "Refreshment Break" },
      { time: "10:30 AM – 11:15 AM", session: "Round 2 – Model Debugging & Refinement" },
      { time: "11:15 AM – 12:45 PM", session: "Round 3 – AI-Powered Chatbot Implementation" },
      { time: "12:45 PM – 01:30 PM", session: "Lunch Break" },
      { time: "01:30 PM – 02:00 PM", session: "Expert Insights, Certificate and Prizes Distribution" }
    ],
    rules: [
      "Participants must bring their own laptop.",
      "Complete all three rounds within the allotted time.",
      "Clean and preprocess the provided dataset by correcting errors and inconsistencies.",
      "Debug the given ML model and integrate the cleaned dataset.",
      "Develop a functional AI chatbot using the corrected model and dataset.",
      "Use only permitted resources and submit all outputs before the deadline."
    ],
    evaluationCriteria: [
      "Dataset Cleaning & Preprocessing Accuracy (25%)",
      "ML Model Debugging & Optimization (30%)",
      "AI Chatbot Functionality & Integration (30%)",
      "Response Accuracy & Reliability (15%)"
    ],
    customContacts: {
      studentLeads: [
        { name: "Rindhya Sree S", role: "Student Event Lead", phone: "8939725377", email: "rindhyasree1201@gmail.com", photo: rindhyaPhoto },
        { name: "Sayuri K", role: "Student Event Co-Lead", phone: "6379338021", email: "sayurikarthikeyan@gmail.com", photo: sayuriPhoto }
      ]
    },
    googleFormUrl: "https://forms.gle/xfaDNTxh7pugGJt37",
    isPlaceholder: false
  },
  {
    id: "algo-nexus",
    name: "AlgoNexus: Distributed Systems Hackathon",
    tagline: "High-Throughput Concurrency & Distributed Consensus Under Extreme Load",
    leadSocietyId: "cs",
    leadSocietyName: "IEEE Computer Society",
    departmentId: "cse",
    departmentName: "Computer Science & Engineering",
    type: "Technical Event",
    participationType: "Team of 2–3 Members",
    fee: "₹250 per Team",
    date: "Day 1 — 10:30 AM to 04:30 PM",
    venue: "Turing High Performance Computing Lab (Room 302)",
    shortDescription: "A high-intensity algorithmic marathon challenging teams to architect distributed consensus algorithms, optimize cache hierarchies, and survive simulated node failures.",
    detailedDescription: "AlgoNexus simulates mission-critical engineering under adversarial network conditions. Participating teams must solve complex distributed systems puzzles, implement raft consensus mechanisms, minimize network latency between distributed nodes, and ensure fault-tolerant data storage under heavy concurrent throughput.",
    objectives: [
      "Demonstrate algorithmic mastery in distributed systems and graph theory.",
      "Implement resilient consensus and low-latency serialization protocols.",
      "Analyze memory profiling and optimize cache locality under concurrent workloads."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Algorithmic Precision & Complexity Sieve",
        duration: "90 Minutes",
        description: "Teams tackle 5 intense algorithmic challenges on distributed state machines, cache invalidation, and custom memory allocators with strict execution time constraints."
      },
      {
        roundNumber: 2,
        title: "Chaos Engineering & Live Fault-Tolerance Sprint",
        duration: "3 Hours",
        description: "Teams deploy their cluster node solution into a live sandbox where synthetic latency spikes, packet drops, and node kills are injected in real time. Scored on uptime and transaction throughput."
      }
    ],
    rules: [
      "Allowed languages: C++, Rust, Go, or Java for optimal performance benchmarking.",
      "External code generation AI tools and unverified packages are strictly prohibited during the live evaluation phase.",
      "Teams must submit working containerized binaries with clear performance profiling logs.",
      "Decisions of the IEEE Computer Society technical jury are final and binding."
    ],
    evaluationCriteria: [
      "Algorithmic correctness and handling of edge-case partitions (35%)",
      "Benchmarked throughput and memory efficiency (25%)",
      "Fault tolerance and recovery speed during Chaos injections (25%)",
      "Code structure, concurrency safety, and documentation clarity (15%)"
    ],
    facultyCoordinatorId: "fac-1",
    studentCoordinatorId: "stu-2",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc-PLACEHOLDER-ALGONEXUS/viewform",
    isPlaceholder: true
  },
  {
    id: "net-architect",
    name: "NetArchitect: 5G/6G Protocol Design Challenge",
    tagline: "Ultra-Reliable Low-Latency Telecommunications Protocol Optimization",
    leadSocietyId: "comsoc",
    leadSocietyName: "IEEE Communications Society",
    departmentId: "ece",
    departmentName: "Electronics & Communication Engineering",
    type: "Technical Event",
    participationType: "Team of 2 Members",
    fee: "₹200 per Team",
    date: "Day 1 — 11:00 AM to 03:30 PM",
    venue: "Shannon Telecommunications & RF Center (Room 214)",
    shortDescription: "Design, simulate, and stress-test packet scheduling and beamforming protocols in simulated 5G massive MIMO and non-terrestrial satellite communication links.",
    detailedDescription: "Organized by IEEE ComSoc, this premier networking contest pits communication engineers against real-world RF challenges. Contestants configure packet schedulers, analyze constellation diagrams, mitigate Doppler shift in satellite uplinks, and balance spectral efficiency against battery power constraints in edge base stations.",
    objectives: [
      "Deep-dive into URLLC (Ultra-Reliable Low-Latency Communication) design.",
      "Model beamforming and Doppler mitigation in simulated LEO satellite constellations.",
      "Optimize QoS (Quality of Service) resource allocation algorithms."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "RF Telemetry & Link Budget Analysis",
        duration: "60 Minutes",
        description: "Rigorous paper-and-MATLAB sprint solving multi-carrier modulation, path loss modeling, and bit error rate (BER) minimization under Rayleigh fading."
      },
      {
        roundNumber: 2,
        title: "NS3 / MATLAB Network Protocol Simulation",
        duration: "2.5 Hours",
        description: "Contestants build a protocol module to schedule bandwidth dynamically for hundreds of high-mobility nodes while maintaining sub-5ms jitter."
      }
    ],
    rules: [
      "Standard NS-3, MATLAB/Simulink, or Python RF toolboxes are permitted.",
      "All configuration parameter files must be submitted alongside graphical BER plots.",
      "Participants are expected to explain mathematical rationale during oral defense."
    ],
    evaluationCriteria: [
      "Mathematical rigor and link budget feasibility (30%)",
      "Simulation throughput, jitter minimization, and spectral efficiency (35%)",
      "Adaptability to dynamic noise levels (20%)",
      "Oral defense before IEEE ComSoc reviewers (15%)"
    ],
    facultyCoordinatorId: "fac-2",
    studentCoordinatorId: "stu-3",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc-PLACEHOLDER-NETARCHITECT/viewform",
    isPlaceholder: true
  },
  {
    id: "grid-surge",
    name: "GridSurge: Autonomous Microgrid Simulation",
    tagline: "Dynamic Load Balancing, Renewables Integration & Smart Grid Resilience",
    leadSocietyId: "pes",
    leadSocietyName: "IEEE Power & Energy Society",
    departmentId: "eee",
    departmentName: "Electrical & Electronics Engineering",
    type: "Technical Event",
    participationType: "Team of 2–3 Members",
    fee: "₹200 per Team",
    date: "Day 2 — 09:30 AM to 01:30 PM",
    venue: "Tesla Power Systems & Drives Laboratory (Room 105)",
    shortDescription: "Engineer and stabilize an islanded microgrid subjected to solar intermittency, peak industrial load spikes, and simulated transmission line faults.",
    detailedDescription: "IEEE PES presents GridSurge, a hardcore simulation challenge targeting the future of green power transmission. Teams utilize specialized grid simulation environments to formulate automated frequency regulation, battery energy storage system (BESS) dispatch, and reactive power compensation.",
    objectives: [
      "Model dynamic microgrid behavior with volatile renewable energy inputs.",
      "Implement PID/Fuzzy logic control for frequency and voltage droop stabilization.",
      "Prevent catastrophic cascading blackouts during sudden high-capacity load disconnects."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Power Flow Analysis & Fault Detection Screening",
        duration: "60 Minutes",
        description: "Analytical round calculating bus admittance matrices, symmetrical components, and optimal capacitor placement."
      },
      {
        roundNumber: 2,
        title: "Live Grid Interconnect & Frequency Regulation",
        duration: "2 Hours",
        description: "Teams tune closed-loop controllers in MATLAB/Simulink/OpenDSS while real-time solar irradiance drops and fault impulses are applied."
      }
    ],
    rules: [
      "Teams may bring their own laptops with pre-configured power simulation suites.",
      "Models must adhere to standard IEEE 14-bus and 33-bus distribution test cases.",
      "Voltage must remain within ±5% tolerance throughout the test scenario."
    ],
    evaluationCriteria: [
      "Grid stability margins and frequency restoration speed (40%)",
      "Economic dispatch efficiency and renewable utilization (30%)",
      "Protection coordination and breaker tripping sequence (20%)",
      "Technical report quality (10%)"
    ],
    facultyCoordinatorId: "fac-4",
    studentCoordinatorId: "stu-1",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc-PLACEHOLDER-GRIDSURGE/viewform",
    isPlaceholder: true
  },
  {
    id: "quantum-photon",
    name: "OptiCore: Photonic Circuit & Optical Sensor Design",
    tagline: "Nanophotonic Waveguides, Laser Telemetry & Quantum Optics Modeling",
    leadSocietyId: "photonics",
    leadSocietyName: "IEEE Photonics Society",
    departmentId: "ece",
    departmentName: "Electronics & Communication Engineering",
    type: "Technical Event",
    participationType: "Individual or Team of 2",
    fee: "₹150 per Team",
    date: "Day 2 — 10:00 AM to 02:00 PM",
    venue: "Raman Photonics & Optoelectronics Lab (Room 408)",
    shortDescription: "Model on-chip optical waveguides, Ring Resonators, and optical biosensors for next-generation silicon photonics coprocessors.",
    detailedDescription: "The IEEE Photonics Society challenges participants to harness electromagnetic wavefronts for computational acceleration. Contestants simulate light propagation through silicon waveguides, minimize bending losses, optimize extinction ratios in Mach-Zehnder interferometers, and design high-sensitivity refractive index sensors.",
    objectives: [
      "Design low-loss silicon-on-insulator (SOI) optical waveguides.",
      "Simulate Mach-Zehnder optical modulators for high-bandwidth data transmission.",
      "Evaluate modal dispersion and Q-factor in optical micro-cavities."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Waveguide Optics & Maxwell Equations Sprint",
        duration: "45 Minutes",
        description: "Rigorous theoretical and numerical evaluation on wave optics, polarization states, and optical dispersion compensation."
      },
      {
        roundNumber: 2,
        title: "FDTD Optical Simulation & Sensor Benchmark",
        duration: "2 Hours",
        description: "Contestants use open-source or academic FDTD simulators to engineer a biosensing ring resonator with maximum resonance wavelength shift per refractive index unit (RIU)."
      }
    ],
    rules: [
      "Open-source tools (Meep, PyFDTD, Lumerical evaluation) or mathematical models are accepted.",
      "All physical dimension parameters must fall within standard foundry DRC rules (220nm silicon thickness).",
      "Clear field profile plots must be demonstrated to the review committee."
    ],
    evaluationCriteria: [
      "Optical field confinement and propagation loss minimization (35%)",
      "Device sensitivity and quality factor (Q-factor) (35%)",
      "Physical fabricability and adherence to silicon photonics design rules (20%)",
      "Presentation and analytical clarity (10%)"
    ],
    facultyCoordinatorId: "fac-2",
    studentCoordinatorId: "stu-3",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc-PLACEHOLDER-OPTICORE/viewform",
    isPlaceholder: true
  },
  {
    id: "tech-for-good",
    name: "Humanitarian TechSprint: Frugal Hardware Innovation",
    tagline: "Engineering Empathetic Solutions for Disaster Relief, Healthcare & Rural Sustainability",
    leadSocietyId: "sight",
    leadSocietyName: "IEEE SIGHT",
    departmentId: "cse",
    departmentName: "Interdisciplinary Research / CSE / ECE",
    type: "Technical Event",
    participationType: "Team of 2–4 Members",
    fee: "₹200 per Team",
    date: "Day 1 — 01:00 PM to 05:00 PM",
    venue: "Innovation & Humanitarian Prototyping FabLab (Ground Floor)",
    shortDescription: "Showcase working technical prototypes, embedded sensor nodes, or software architectures engineered to resolve crucial humanitarian and environmental challenges.",
    detailedDescription: "IEEE SIGHT champions technology with purpose. Teams present real functional prototypes addressing assistive mobility, low-cost diagnostic screening, clean water telemetry, off-grid emergency mesh communication, or climate impact sensing in marginalized communities.",
    objectives: [
      "Engineer robust, field-deployable solutions with frugal bill-of-materials (BOM).",
      "Demonstrate live functional sensing, telemetry, or diagnostic capability.",
      "Formulate sustainable life-cycle models for real community deployment."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Technical Feasibility & Architecture Scrutiny",
        duration: "60 Minutes",
        description: "Rigorous technical pitch, circuit design breakdown, bill of materials review, and community impact defense."
      },
      {
        roundNumber: 2,
        title: "Live Hardware/Software Stress Demonstration",
        duration: "2 Hours",
        description: "Real-time demonstration under simulated adverse conditions (low battery, zero cellular signal, high noise environment)."
      }
    ],
    rules: [
      "Working prototype or verified hardware testbench is mandatory.",
      "Projects must be technically sound, reproducible, and economically viable for community scaling.",
      "Teams must submit detailed circuit schematics and firmware repositories."
    ],
    evaluationCriteria: [
      "Technical rigor and engineering ingenuity (35%)",
      "Demonstrated functional readiness and field resilience (30%)",
      "Frugality and affordability of implementation (20%)",
      "Measurable humanitarian and community impact (15%)"
    ],
    facultyCoordinatorId: "fac-3",
    studentCoordinatorId: "stu-4",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc-PLACEHOLDER-TECHFORGOOD/viewform",
    isPlaceholder: true
  },
  {
    id: "bids-and-bits",
    name: "BIDS AND BITS",
    tagline: "Bid It. Build It. Pitch It.",
    leadSocietyId: "sps",
    leadSocietyName: "IEEE Signal Processing Society",
    departmentId: "ece",
    departmentName: "Electronics & Communication Engineering",
    type: "Technical Event",
    participationType: "Team of 2–5 Members",
    fee: "₹150 per Team",
    date: "20 January 2027 • 9:00 AM – 2:30 PM",
    venue: "VLSI Lab and ECE Seminar Hall, Jeppiaar Engineering College (Autonomous)",
    shortDescription: "BIDS AND BITS is a hands-on electronics challenge in four rounds: solve a signal-themed escape room, bid for components in an auction, build a working circuit while decoding hidden signals, and pitch your prototype.",
    detailedDescription: "BIDS AND BITS, organised by the IEEE Signal Processing Society (IEEE SPS) in collaboration with the Department of ECE as part of ASEMIC 2K27, is a one-day electronics build-a-thon testing technical knowledge, strategy, and innovation across four dynamic rounds.",
    objectives: [
      "Solve escape-room themed quiz questions and puzzles on signals, communication systems, and basic electronics.",
      "Manage an auction budget strategically to acquire electronic components and integrate mystery components.",
      "Build a working circuit, unlock bonus components via signal-decoding tasks, and pitch the final prototype."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Signal Escape (Quiz Challenge)",
        duration: "9:45 AM – 10:15 AM",
        description: "Solve escape-room themed quiz questions and puzzles on signals, communication systems, and basic electronics."
      },
      {
        roundNumber: 2,
        title: "The Component Auction",
        duration: "10:30 AM – 11:00 AM",
        description: "Receive a development board and bid for electronic components within a fixed budget; mystery components must be used in the final circuit."
      },
      {
        roundNumber: 3,
        title: "Build & Decode",
        duration: "11:00 AM – 12:45 PM",
        description: "Design and build a working circuit using auctioned and mystery components, and unlock one extra component via signal-decoding tasks."
      },
      {
        roundNumber: 4,
        title: "Pitch Your Innovation",
        duration: "1:30 PM – 2:30 PM",
        description: "Present your prototype to the jury, explaining its concept, working principle, features, and real-world applications."
      }
    ],
    rules: [
      "Participation is open to engineering students (mainly ECE and EEE); teams of 2–5 members must register and pay ₹150 per team.",
      "Participants must work in teams throughout the event.",
      "Each team must use a development board provided by the organizers.",
      "Teams must manage their auction budget carefully. No additional budget will be provided.",
      "Mystery components provided by the organizers must be incorporated into the final circuit.",
      "One additional component can only be obtained by successfully completing the signal-decoding tasks.",
      "Participants must complete each round within the specified time limit.",
      "Teams are permitted to use only the components purchased during the auction for circuit construction.",
      "All circuits and prototypes must follow the safety guidelines provided by the organizers.",
      "The jury's decision will be final."
    ],
    evaluationCriteria: [
      "Functionality of the circuit (30%)",
      "Technical understanding (25%)",
      "Creativity and innovation (25%)",
      "Presentation skills (20%)"
    ],
    prizes: "Winner: Rs. 1,000 Cash Prize + Medals for Winner & Runner-up Teams",
    facultyCoordinatorId: "fac-2",
    studentCoordinatorId: "stu-3",
    googleFormUrl: "https://forms.gle/1gNFs9XWZNz4MAiY7",
    isPlaceholder: false
  },
  {
    id: "she-leads-tech",
    name: "AdaInov: Autonomous AI & Edge Computing Sprint",
    tagline: "High-Performance Edge AI, Model Quantization & Autonomous Systems",
    leadSocietyId: "wie",
    leadSocietyName: "IEEE Women in Engineering",
    departmentId: "aids",
    departmentName: "AI & Data Science / IT",
    type: "Technical Event",
    participationType: "Team of 2–3 (Must have at least one woman engineer)",
    fee: "₹200 per Team",
    date: "Day 1 — 10:00 AM to 03:00 PM",
    venue: "Ada Lovelace Computing Center (Room 401)",
    shortDescription: "Deploy quantized neural networks onto embedded edge architectures for real-time robotic vision and drone telemetry under strict power limits.",
    detailedDescription: "Organized by IEEE WIE, AdaInov is an advanced AI engineering challenge designed to cultivate technical excellence. Teams are provided resource-constrained edge hardware simulators (representing IoT drones and medical micro-devices). The challenge is to compress large vision-language models, apply int8 quantization, and maintain 95%+ precision at 60 FPS.",
    objectives: [
      "Implement model pruning, distillation, and tensor quantization techniques.",
      "Optimize inference pipelines on simulated edge accelerators (NPU/GPU).",
      "Solve low-latency real-time spatial object detection and tracking."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Quantization & Architectural Pruning Sprint",
        duration: "90 Minutes",
        description: "Teams receive a bloated 500MB convolutional/transformer model and must compress it below 25MB while preserving core classification accuracy."
      },
      {
        roundNumber: 2,
        title: "Edge Hardware Inference Live Benchmark",
        duration: "2.5 Hours",
        description: "Deploying compressed models onto benchmark rigs simulating micro-watt power constraints. Tested against adverse camera glare and occlusion."
      }
    ],
    rules: [
      "PyTorch, ONNX Runtime, TensorRT, or TensorFlow Lite allowed.",
      "Hardware benchmark tests will run on standard Linux edge testbeds.",
      "Teams must maintain at least 50% women representation in alignment with WIE charter."
    ],
    evaluationCriteria: [
      "Inference speedup (FPS) and memory compression ratio (35%)",
      "Preservation of F1-Score on unseen test data (30%)",
      "Energy consumption profile during continuous inference (20%)",
      "Architecture design documentation and code hygiene (15%)"
    ],
    facultyCoordinatorId: "fac-3",
    studentCoordinatorId: "stu-4",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc-PLACEHOLDER-ADAINOV/viewform",
    isPlaceholder: true
  },
  {
    id: "cyber-sentinel",
    name: "CyberSentinel: Binary Exploitation & Defense CTF",
    tagline: "Memory Corruption, Reverse Engineering & Zero-Day Patching Arena",
    leadSocietyId: "cs",
    leadSocietyName: "IEEE Computer Society",
    departmentId: "it",
    departmentName: "Information Technology",
    type: "Technical Event",
    participationType: "Team of 2 Members",
    fee: "₹250 per Team",
    date: "Day 2 — 10:00 AM to 04:00 PM",
    venue: "Cyber Defense & Penetration Testing War Room (Room 310)",
    shortDescription: "A military-grade Capture The Flag tournament covering Linux kernel exploitation, heap overflows, cryptographic flaws, and live binary patching.",
    detailedDescription: "IEEE Computer Society hosts CyberSentinel, an intense technical war-game. Competitors reverse-engineer obfuscated binaries, identify zero-day vulnerabilities in mock industrial SCADA firmwares, bypass ASLR/DEP mitigations via Return-Oriented Programming (ROP), and patch vulnerable endpoints against automated adversary bots.",
    objectives: [
      "Reverse engineer compiled ELF and PE binaries using disassemblers.",
      "Craft weaponized proof-of-concept exploits for memory corruption vulnerabilities.",
      "Deploy robust kernel-level security mitigations without breaking operational services."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Jeopardy-Style Reverse Engineering Sprint",
        duration: "2 Hours",
        description: "Teams solve 8 progressive flags across reverse engineering, custom cryptosystems, and web assembly vulnerabilities."
      },
      {
        roundNumber: 2,
        title: "Attack-Defense Binary Patching Arena",
        duration: "3 Hours",
        description: "Teams defend their own virtual server running proprietary network services while probing and exploiting opposing teams' unpatched services."
      }
    ],
    rules: [
      "Standard CTF rules apply: DoS attacks on competition infrastructure are strictly prohibited.",
      "Disassemblers (Ghidra, IDA Pro Free, Radare2, GDB/Pwndbg) are permitted.",
      "All exploits must be documented with python exploit scripts."
    ],
    evaluationCriteria: [
      "Cumulative CTF score and speed of first blood flags (50%)",
      "Service uptime during the Attack-Defense phase (30%)",
      "Quality of writeups and vulnerability mitigation code (20%)"
    ],
    facultyCoordinatorId: "fac-1",
    studentCoordinatorId: "stu-2",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc-PLACEHOLDER-CYBERSENTINEL/viewform",
    isPlaceholder: true
  }
];

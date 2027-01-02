import revantaLogo from '../assets/events/revanta.png';
import businessLogo from '../assets/events/business.png';
import aeronexLogo from '../assets/events/aeronex.png';
import itophosLogo from '../assets/events/itophos.png';
import msRahulPhoto from '../assets/aeronex/ms_rahul.png';
import dharshiniPhoto from '../assets/aeronex/dharshini.png';
import vethikaPhoto from '../assets/itophos/vethika.png';
import techsparkLogo from '../assets/events/techspark.png';
import bidsAndBitsLogo from '../assets/events/bids_and_bits.png';
import febinElizabethPhoto from '../assets/bids_and_bits/febin_elizabeth.jpg';
import muthurajaPhoto from '../assets/bids_and_bits/muthuraja_r.jpg';
import novatrixLogo from '../assets/events/novatrix.png';
import voltixLogo from '../assets/events/voltix.png';
import slytherinLogo from '../assets/events/slytherin.png';
import sdgAiLogo from '../assets/events/sdg_ai.png';
import stratnovaLogo from '../assets/events/stratnova.png';
import elanchezhiyanPhoto from '../assets/stratnova/elanchezhiyan.jpg';
import pitchOnLogo from '../assets/events/pitch_on.jpg';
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
    fee: "IEEE: ₹100 | Non-IEEE: ₹150",
    date: "20 January 2027 — 09:30 AM to 02:30 PM (IST)",
    venue: "Biotechnology Block (Offline)",
    deadline: "16 Jan 2027",
    maxTeams: 15,
    eligibility: "UG and PG students from life science department",
    prizes: "Winner: Rs. 1,000",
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
    prizes: "Winner: Rs. 1,000 Cash Prize + Medal | Runner-up: Medal",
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
    date: "20 January 2027 — 09:00 AM to 03:00 PM (IST)",
    venue: "Chamber 3 (College) | IT Lab (School)",
    deadline: "18 January 2027",
    maxTeams: null,
    eligibility: "UG/PG College Students (LIGHT TO TECH) & Open to School Students (LYTE BYTE)",
    prizes: "College (LIGHT TO TECH) — Winner: Cash Prize, Medals & Certificate | Runner-up: Medals & Certificate | School (LYTE BYTE) — Winner & Runner-up: Medals & Certificates",
    shortDescription: "ITOPHOS brings together Photonics and Information Technology through two parallel offline tracks: LIGHT TO TECH (college innovation challenge) and LYTE BYTE (school coding & photonics challenge).",
    detailedDescription: "ITOPHOS — The Convergence of Light and Technology, organized by IEEE Photonics Society in collaboration with the Department of Information Technology, hosts two parallel tracks: LIGHT TO TECH (for UG/PG students to build working digital solutions for Photonics challenges) and LYTE BYTE (a three-round programming, optics, and case-study challenge for Class 11 & 12 school students).",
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
    id: "novatrix",
    name: "NOVATRIX",
    tagline: "Think • Decode • Debug • Innovate",
    logo: novatrixLogo,
    leadSocietyId: "comsoc",
    leadSocietyName: "IEEE Computer Society & Communication Society",
    departmentId: "mca",
    departmentName: "Master of Computer Applications (MCA)",
    type: "Technical Event",
    participationType: "Team of 2–3 Members (College & School Categories)",
    fee: "School: FREE | IEEE: ₹100 | Non-IEEE: ₹200",
    date: "20 January 2027 (Thursday) • 9:00 AM – 3:00 PM",
    venue: "Jeppiaar EduCity (On-Campus Classroom)",
    shortDescription: "NOVATRIX – The Offline Technology Challenge is a two-session competition for College (MCA) and School students featuring Digital Detectives (40%) and The Application Arena (60%).",
    detailedDescription: "NOVATRIX, presented by ASEMIC 2K27 in association with IEEE Computer Society & IEEE Communication Society and in collaboration with the Department of MCA, is a two-session offline technology competition with separate College (MCA Technical Championship) and School (School Innovation Championship) categories.",
    objectives: [
      "Solve progressive digital investigation challenges across secret message decoding, cybersecurity, logic puzzles, and code debugging.",
      "Design and build an offline application prototype with database design (MCA) or paper-based UI & flowchart (School).",
      "Strengthen analytical thinking, system design, teamwork, and technical presentation."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Session 1 – The Digital Detectives",
        duration: "09:30 AM – 10:15 AM",
        description: "Act as digital investigators across 4 activities: Secret Message Decoding (25 pts), Cybersecurity Quiz (25 pts), Logical Puzzles (25 pts), and Find the Error (25 pts)."
      },
      {
        roundNumber: 2,
        title: "Session 2 – The Application Arena",
        duration: "10:30 AM – 12:00 PM",
        description: "Tackle a real-world problem statement offline: MCA teams build a working prototype & SQLite DB using VS Code/Python; School teams present paper-based UI & flowcharts."
      }
    ],
    rules: [
      "Each team must have 2–3 members (separate College/MCA and School categories).",
      "Complete challenges within the given time.",
      "Follow the challenge sequence to unlock the next clue.",
      "All activities will be conducted completely offline (no internet required).",
      "MCA teams must submit technical deliverables, while school teams must submit paper-based designs.",
      "Judges' decisions are final."
    ],
    evaluationCriteria: [
      "Session 1 – The Digital Detectives (40% of overall score)",
      "Session 2 – The Application Arena (60% of overall score)",
      "Session 2 Breakdown: Innovation (25), Technical Implementation (25), Practical Usefulness (20), Presentation (15), Teamwork (15)"
    ],
    prizes: "College & School Winners: Cash Prize + Trophy + Certificate | Runners-up: Trophy + Certificate",
    juryMembers: [
      {
        name: "Casbro V",
        designation: "System Engineer • Generative AI / Agentic AI Engineer",
        organization: "Tata Consultancy Services (TCS)"
      },
      {
        name: "Nixon Ebenezar",
        designation: "Founder & Director | Entrepreneur | Research & Innovation Mentor",
        organization: "TechKnots LLP",
        linkedin: "https://www.linkedin.com/in/nixon-ebenezar"
      }
    ],
    facultyCoordinatorId: "fac-2",
    studentCoordinatorId: "stu-3",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe1X_8TRS-PPSnZn6tVrrIjElwgF7F0YeXdtNdNVdDn2kObzQ/viewform?usp=header",
    isPlaceholder: false
  },
  {
    id: "voltix",
    name: "VOLTIX",
    tagline: "Solve it. Build it. Present it.",
    logo: voltixLogo,
    leadSocietyId: "pes",
    leadSocietyName: "IEEE Power & Energy Society",
    departmentId: "eee",
    departmentName: "Electrical & Electronics Engineering",
    type: "Technical Event",
    participationType: "Team of 2–3 Members",
    fee: "IEEE: ₹100 | Non-IEEE: ₹150",
    date: "20 January 2027 • 9:00 AM – 2:30 PM",
    venue: "DSD Lab, Jeppiaar EduCity (Offline)",
    shortDescription: "VOLTIX is a three-round technical challenge where participants analyze circuits, identify missing components, build prototypes, and present innovative power and energy solutions.",
    detailedDescription: "VOLTIX, organized by IEEE Power & Energy Society (PES) in collaboration with the Department of EEE, is an interactive, hands-on technical event designed to challenge participants' circuit knowledge and engineering creativity across three rounds: Circuit Decode, Power Play (Build Prototype), and Prototype Presentation.",
    objectives: [
      "Identify missing components in incomplete circuits within a time limit and earn speed-based points.",
      "Select a theme, choose a problem statement, and build a working prototype on the organizers' website.",
      "Present the prototype's working principle, solution, and practical applications to the judges."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Round 1 – Circuit Decode",
        duration: "9:45 AM – 10:15 AM (30 Min)",
        description: "Identify missing components in incomplete circuits. Points are awarded by speed (≤10 min: 25 pts, ≤15 min: 20 pts, ≤20 min: 15 pts, 20–30 min: 10 pts; −3 pts per wrong answer)."
      },
      {
        roundNumber: 2,
        title: "Round 2 – Power Play (Build Prototype)",
        duration: "11:00 AM – 12:00 PM (1 Hr)",
        description: "Select a theme, pick a problem statement, and design and build a working prototype on the organizers' website using the provided components."
      },
      {
        roundNumber: 3,
        title: "Round 3 – Present Prototype",
        duration: "12:00 PM – 2:00 PM",
        description: "Pitch your completed prototype to the judges, explaining the problem statement, proposed solution, working principle, and practical applications."
      }
    ],
    rules: [
      "Each team must have 2 to 3 members.",
      "Participants must complete each round within the specified time limit.",
      "Time taken in Round 1 will be recorded by the organizers and points awarded according to the speed slabs.",
      "In Round 2, prototypes must be built on the organizers' website using only the components provided.",
      "Each wrong answer in Round 1 carries a 3-point deduction.",
      "In Round 3, the presentation must address the condition or problem given by the organizers.",
      "The judge's decision will be final."
    ],
    evaluationCriteria: [
      "Round 1 Speed & Accuracy (up to 25 pts, −3 per wrong answer)",
      "Round 2 Prototype Implementation on Event Platform",
      "Round 3 Technical Pitch, Working Principle & Practical Applications (Total 90 pts)"
    ],
    prizes: "Winner: Rs. 1,000 Cash Prize",
    facultyCoordinatorId: "fac-4",
    studentCoordinatorId: "stu-1",
    googleFormUrl: "https://forms.gle/uLyZEJQ9SX93SgBb8",
    isPlaceholder: false
  },
  {
    id: "bids-and-bits",
    name: "BIDS AND BITS",
    tagline: "Bid It. Build It. Pitch It.",
    logo: bidsAndBitsLogo,
    leadSocietyId: "sps",
    leadSocietyName: "IEEE Signal Processing Society",
    departmentId: "ece",
    departmentName: "Electronics & Communication Engineering",
    type: "Technical Event",
    participationType: "Team of 2–3 Members",
    fee: "IEEE: ₹100 | Non-IEEE: ₹150",
    date: "20 January 2027 • 9:00 AM – 2:30 PM",
    venue: "VLSI Lab, Jeppiaar Engineering College (Autonomous)",
    eligibility: "Open to all college students of any year or department",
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
      "Participation is open to all college students of any year or department; teams of 2–3 members must register and pay ₹100 (IEEE members) or ₹150 (non-IEEE members) per team.",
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
    evaluationCriteria: [],
    juryMembers: [
      {
        name: "Febin Elizabeth",
        designation: "Director",
        organization: "OliveIOT",
        photo: febinElizabethPhoto,
        linkedin: "https://www.linkedin.com/in/febin-elizabeth-bb29a365/"
      },
      {
        name: "Muthuraja R",
        designation: "Chief Technology Officer",
        organization: "OliveIOT",
        photo: muthurajaPhoto,
        linkedin: "https://www.linkedin.com/in/muthuraja-r-a96031133/"
      }
    ],
    prizes: "Winner: Rs. 1,000 Cash Prize + Medals for Winner & Runner-up Teams",
    facultyCoordinatorId: "fac-2",
    studentCoordinatorId: "stu-3",
    googleFormUrl: "https://forms.gle/1gNFs9XWZNz4MAiY7",
    isPlaceholder: false
  },
  {
    id: "slytherin",
    name: "SLYTHERIN 27",
    tagline: "THE PARADOX",
    logo: slytherinLogo,
    leadSocietyId: "wie",
    leadSocietyName: "IEEE Women in Engineering (WIE)",
    departmentId: "cse",
    departmentName: "Computer Science & Engineering",
    type: "Technical Event",
    participationType: "Team of 2 Members (Max 20 Teams)",
    fee: "IEEE: ₹300 | Non-IEEE: ₹400",
    date: "20 January 2027 • 9:30 AM – 2:00 PM",
    venue: "CSE Laboratory (Offline)",
    shortDescription: "SLYTHERIN'27 is a technical coding competition featuring three challenging rounds: Blind Code, Code Swap, and Maze Challenge, testing programming logic, debugging, and teamwork.",
    detailedDescription: "SLYTHERIN 27 — THE PARADOX, organized by IEEE Women in Engineering (WIE) [SB Code: 64691] in collaboration with the Department of CSE, tests programming skills, logical thinking, debugging, and teamwork across Blind Code (10 qualifiers), Code Swap (6 teams qualify), and the three-level Maze Challenge.",
    objectives: [
      "Code under pressure without screen visibility in Blind Code (10 min per participant).",
      "Debug and extend a teammate's code seamlessly in Code Swap without starting from scratch.",
      "Clear all three progressive coding levels in sequence in the Maze Challenge."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Round 1 – Blind Code",
        duration: "10:00 AM – 10:40 AM",
        description: "10 minutes per participant; 10 qualifiers. Draw numbered chits (1–10) and compete head-to-head with screens hidden. Fewest errors wins; earliest submission breaks ties."
      },
      {
        roundNumber: 2,
        title: "Round 2 – Code Swap",
        duration: "10:40 AM – 11:30 AM",
        description: "10 minutes total per team; 6 teams qualify. Both members participate—the second must understand, debug, and complete the existing code without starting from scratch."
      },
      {
        roundNumber: 3,
        title: "Round 3 – Maze Challenge",
        duration: "11:30 AM – 1:00 PM",
        description: "Three progressive coding levels completed in sequence. Switching tabs or leaving the game page is prohibited. Fastest successful completion wins."
      }
    ],
    rules: [
      "General: Teams must have 2 members (max 20 teams / 40 participants). Follow coordinator instructions; malpractice is not permitted.",
      "Blind Code: One representative per team draws a chit (1–10) and codes for 10 minutes with screens hidden. Fewest errors wins; earliest submission breaks ties.",
      "Code Swap: Both members participate; the second member must debug and complete the existing code—starting from scratch is not allowed.",
      "Maze Challenge: Complete all three levels in sequence; skipping levels, switching tabs, minimizing, or leaving the game page is prohibited."
    ],
    evaluationCriteria: [
      "Code correctness and accuracy",
      "Number of errors",
      "Time taken to complete the challenge",
      "Logical thinking and problem-solving approach",
      "Successful completion of all assigned tasks"
    ],
    juryMembers: [
      {
        name: "Shalini B",
        designation: "Founder & CEO @ Tech Spark Academy | Co-Founder & COO @ Zentavix Private Limited"
      }
    ],
    prizes: "Winner: Rs. 1,000 + Internship | Runner-up: Exclusive Access to a Custom-Built Web Application",
    facultyCoordinatorId: "fac-1",
    studentCoordinatorId: "stu-2",
    googleFormUrl: "",
    isPlaceholder: false
  },
  {
    id: "sdg-ai-innovate",
    name: "SDG AI INNOVATE",
    tagline: "The Intelligent Solution Challenge",
    logo: sdgAiLogo,
    leadSocietyId: "sight",
    leadSocietyName: "IEEE SIGHT",
    departmentId: "aids",
    departmentName: "Artificial Intelligence & Data Science",
    type: "Technical Event",
    participationType: "Team of 2–3 Members (School & College)",
    fee: "School: ₹100 | College: ₹200",
    date: "20 January 2027 • 9:00 AM – 2:30 PM",
    venue: "AI & DS Laboratory, Jeppiaar EduCity (Offline)",
    shortDescription: "SDG AI INNOVATE challenges School (Junior Sparks) and College (AI Pioneers) teams through PPT presentations, Quiz Spark, prepared AI model explanations, and live jury-assigned feature additions.",
    detailedDescription: "SDG AI INNOVATE — The Intelligent Solution Challenge, organized by IEEE SIGHT in collaboration with the Department of Artificial Intelligence & Data Science, features two dedicated tracks: School (Junior Sparks — PPT Presentation & Quiz Spark) and College (AI Pioneers — AI Model Explanation & Live Jury Feature Integration).",
    objectives: [
      "School (Junior Sparks): Present innovative SDG-aligned ideas via PPT and compete in two rounds of Quiz Spark.",
      "College (AI Pioneers): Present and explain a prepared AI model in Round 1.",
      "College Round 2: Implement live feature additions assigned by the Jury."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "School (Junior Sparks) – PPT & Quiz Spark",
        duration: "2 Rounds",
        description: "PPT Presentation followed by Quiz Spark: Round 1 answers given questions, and Round 2 answers advanced questions for selected qualifiers."
      },
      {
        roundNumber: 2,
        title: "College (AI Pioneers) – AI Model & Feature Challenge",
        duration: "2 Rounds",
        description: "Round 1: Explanation of prepared AI model. Round 2: Add new features assigned live by the Jury."
      }
    ],
    rules: [
      "Team size: 2 to 3 members per team (offline mode at AI & DS Laboratory, Jeppiaar EduCity).",
      "School Category (Junior Sparks): Open to school students — ₹100 registration fee per team.",
      "College Category (AI Pioneers): Open to UG students from AI-involved departments — ₹200 registration fee per team.",
      "Judges' decisions are final and binding."
    ],
    evaluationCriteria: [
      "Innovation & SDG Alignment",
      "Technical Depth & AI Model Understanding",
      "Live Feature Implementation (College) / Quiz Accuracy (School)",
      "Presentation Clarity & Teamwork"
    ],
    prizes: "To Be Announced",
    facultyCoordinatorId: "fac-3",
    studentCoordinatorId: "stu-4",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSecv8435VAmNn01wuxd0W2eHIh78RTuTmVIuQOoPePQaM57Fw/viewform?usp=publish-editor",
    isPlaceholder: false
  },
  {
    id: "stratnova",
    name: "STRATNOVA",
    tagline: "Think. Strategize. Dominate.",
    logo: stratnovaLogo,
    leadSocietyId: "sight",
    leadSocietyName: "IEEE SIGHT AG & WIE AG",
    departmentId: "sh",
    departmentName: "Science & Humanities",
    type: "Technical Event",
    participationType: "Individual / Team",
    fee: "IEEE: ₹100 | Non-IEEE: ₹150",
    date: "20 January 2027 • 9:00 AM – 3:00 PM",
    venue: "Jeppiaar EduCity (Offline)",
    shortDescription: "An arena of strategic thinking, innovative ideas, and smart decision-making. Challenge your limits, showcase your skills, and turn your strategies into success.",
    detailedDescription: "STRATNOVA — Think. Strategize. Dominate., organized by IEEE SIGHT AG & WIE AG in association with the Department of Science & Humanities, challenges participants across strategic thinking and planning, innovative ideas and creativity, problem-solving and decision-making, and effective strategy execution.",
    objectives: [
      "Strategic thinking and planning under real-world scenarios.",
      "Innovative ideas, creativity, and smart decision-making.",
      "Effective presentation and strategy execution before the jury."
    ],
    rounds: [],
    rules: [],
    evaluationCriteria: [],
    prizes: "To Be Announced",
    juryMembers: [
      {
        name: "Elanchezhiyan Ragavan",
        designation: "Founder and CEO",
        organization: "Socialzog",
        expertise: "Startup Consulting, Digital Marketing, Business Strategy & Startup Problem-Solving",
        photo: elanchezhiyanPhoto,
        linkedin: "https://www.linkedin.com/in/elanchezhiyan/"
      }
    ],
    facultyCoordinatorId: "fac-2",
    studentCoordinatorId: "stu-4",
    googleFormUrl: "",
    isPlaceholder: false
  },
  {
    id: "pitch-on",
    name: "PITCH-On'27",
    tagline: "Innovate • Pitch • Defend",
    logo: pitchOnLogo,
    leadSocietyId: "sps",
    leadSocietyName: "IEEE SPS & IEEE PES",
    departmentId: "mech",
    departmentName: "Mechanical Engineering",
    type: "Technical Event",
    participationType: "Solo or Teams up to 4 Members",
    fee: "IEEE: ₹100 / head | Non-IEEE: ₹150 / head",
    date: "20 January 2027 • 9:00 AM – 2:00 PM",
    venue: "Jeppiaar EduCity (Offline)",
    shortDescription: "PITCH-On'27 is a hackathon event inviting all engineering disciplines to present authentic innovations in a 7-minute pitch (PoC carries 30% weightage) followed by a 3-minute Jury Q&A.",
    detailedDescription: "PITCH-On'27 — THE HACKATHON, organized in association with the Department of Mechanical Engineering and in collaboration with IEEE SPS and IEEE PES, gives engineering innovators a competitive stage to pitch authentic ideas with optional PoC/prototypes and defend their research before an expert jury panel.",
    objectives: [
      "Provide upcoming engineering graduates a stage to test innovative ideas and receive valuable feedback.",
      "Build a competitive learning environment to sharpen core engineering, presentation, and defense skills."
    ],
    rounds: [
      {
        roundNumber: 1,
        title: "Round 1: Pitch",
        duration: "7 Minutes",
        description: "Present your idea with a PPT. Optional PoC / Prototypes are welcome and carry a 30% weightage advantage. Judged on technical & economic feasibility, novelty, reliability, fitness of purpose, confidence, clarity, and coordination."
      },
      {
        roundNumber: 2,
        title: "Round 2: Jury Q&A",
        duration: "3 Minutes",
        description: "Defend your idea before an expert panel of judges and demonstrate the depth of your research."
      }
    ],
    rules: [
      "Time limits (7 min Pitch + 3 min Q&A) must be adhered to with no compromise.",
      "Individual & Team participation (up to 4 members) is allowed.",
      "Use of external templates is strictly prohibited.",
      "Files must be submitted in the institute’s standard format (template), 2 days prior to the event for screening.",
      "A strict formal dress code is expected to be followed.",
      "Jury decision will be final."
    ],
    evaluationCriteria: [
      "PoC / Prototype Advantage (30% weightage in Round 1)",
      "Technical & Economic Feasibility",
      "Novelty, Reliability & Fitness of Purpose",
      "Stage Confidence, Clarity & Team Coordination",
      "Depth of Knowledge & Research (Jury Q&A)"
    ],
    prizes: "Cash Prize: Rs. 1,000",
    facultyCoordinatorId: "fac-4",
    studentCoordinatorId: "stu-1",
    googleFormUrl: "",
    isPlaceholder: false
  }
];

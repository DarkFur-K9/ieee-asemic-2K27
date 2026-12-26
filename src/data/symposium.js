/**
 * Centralized Symposium Metadata & Configuration
 * NOTE: Fields marked with isPlaceholder: true represent unconfirmed preview data.
 * In Phase 2, these will be replaced with verified administration inputs.
 */
export const symposiumData = {
  // Brand & Identity
  name: "IEEE TECHNOVA 2026",
  shortName: "TECHNOVA '26",
  tagline: "Bridging Autonomous Intelligence, Resilient Networks & Humanitarian Engineering",
  edition: "Annual All-India IEEE Technical Symposium",
  isPlaceholder: true,

  // Dates & Venue
  dateDisplay: "March 27-28, 2026",
  countdownTarget: "2026-03-27T09:00:00",
  venue: {
    campus: "College of Engineering & Technology Campus",
    auditorium: "Dr. A.P.J. Abdul Kalam Memorial Auditorium",
    city: "Chennai, Tamil Nadu, India",
    googleMapsUrl: "https://maps.google.com/?q=College+Campus+Auditorium",
    isPlaceholder: true
  },

  // About Section Details
  about: {
    introduction: "IEEE TECHNOVA 2026 is the flagship annual technical symposium uniting seven distinguished IEEE student chapters and academic engineering departments under one collaborative umbrella.",
    vision: "To cultivate a premier national technical ecosystem where budding engineers, researchers, and innovators intersect with cutting-edge industry methodologies and humanitarian technologies.",
    purpose: "Provide a rigorous competitive arena that tests analytical engineering depth, software prowess, photonic innovations, and sustainable power architecture while fostering cross-disciplinary collaboration.",
    technicalLearningFocus: "Every competition and exhibition is strictly technical, structured with multi-tier evaluation rubrics, problem statements formulated by domain specialists, and hands-on hardware/software demonstrations.",
    isPlaceholder: true
  },

  // Configurable Highlights / Statistics
  highlights: [
    {
      id: "societies",
      value: "7",
      suffix: "",
      label: "IEEE Societies",
      description: "Collaborating Student Branch Chapters & Affinity Groups",
      isPlaceholder: false
    },
    {
      id: "events",
      value: "10",
      suffix: "+",
      label: "Technical Events",
      description: "Rigorous domain-specific competitions & hackathons",
      isPlaceholder: true
    },
    {
      id: "departments",
      value: "6",
      suffix: "",
      label: "Academic Departments",
      description: "Inter-departmental faculty mentorship & lab facilities",
      isPlaceholder: true
    },
    {
      id: "participants",
      value: "1500",
      suffix: "+",
      label: "Expected Delegates",
      description: "Talented engineering students from premier institutes",
      isPlaceholder: true
    }
  ],

  // 4-Stage High-Level Symposium Flow (Strictly NO invented hourly timetable)
  flow: [
    {
      step: 1,
      title: "Common Inauguration",
      tagline: "Opening Keynote & Protocol",
      description: "Grand inaugural ceremony featuring distinguished IEEE Madras Section leadership, keynote address, and unveiling of the symposium proceedings at the Main Auditorium.",
      venue: "Main Auditorium",
      badge: "Stage 01"
    },
    {
      step: 2,
      title: "Technical Events Across Venues",
      tagline: "Concurrent Domain Competitions",
      description: "Multi-round competitions commence simultaneously across specialized engineering laboratories, computing clusters, and seminar halls led by respective IEEE chapters.",
      venue: "Designated Department Labs",
      badge: "Stage 02"
    },
    {
      step: 3,
      title: "Conclusion & Final Jury Evaluation",
      tagline: "Project Presentations & Scrutiny",
      description: "Final rounds, project demonstrations, and rigorous review by expert judging panels comprising industry practitioners and senior IEEE researchers.",
      venue: "Respective Event Halls",
      badge: "Stage 03"
    },
    {
      step: 4,
      title: "Common Valedictory & Prize Distribution",
      tagline: "Honoring Excellence",
      description: "United valedictory assembly, cash prize distributions, certificates of merit, and recognition of the overall best-performing institutional delegation.",
      venue: "Main Auditorium",
      badge: "Stage 04"
    }
  ],

  // Contact & Administration
  contact: {
    collegeName: "IEEE Student Branch — College of Engineering",
    address: "IEEE Student Branch Office, Academic Block III, Technology Enclave, Chennai 600025",
    email: "symposium.ieee@college.edu",
    supportEmail: "helpdesk.technova2026@gmail.com",
    phones: ["+91 98765 43210", "+91 94444 12345"],
    socialLinks: {
      linkedin: "https://linkedin.com/company/ieee-student-branch",
      instagram: "https://instagram.com/ieee_sb_college",
      twitter: "https://twitter.com/ieee_symposium",
      github: "https://github.com/ieee-student-branch"
    },
    isPlaceholder: true
  }
};

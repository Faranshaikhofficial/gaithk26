/**
 * GANITH 2026 – THE ELEMENTALS: THE COSMIC SYNTHESIS
 * Mathematics and Statistics Association (MSA)
 * Pillai College of Arts, Commerce and Science (PCACS), New Panvel
 * 
 * Centralized Configuration File
 */

window.GANITH_CONFIG = {
  festival: {
    name: "GANITH 2026",
    edition: "Annual Intercollegiate Festival",
    theme: "THE ELEMENTALS: THE COSMIC SYNTHESIS",
    organizer: "Mathematics and Statistics Association (MSA)",
    institution: "Pillai College of Arts, Commerce and Science (Autonomous)",
    campus: "Dr. K. M. Vasudevan Pillai Campus, Sector 16, New Panvel, Navi Mumbai 410206",
    dates: "December 17 & 18, 2026",
    contactEmail: "msa.pcacs@gmail.com",
    contactPhone: "+91 85911 54197 (Karan)",
    instagram: "https://instagram.com/msa_pcacs",
    linkedin: "https://linkedin.com/school/pillai-college"
  },

  /**
   * =========================================================================
   * GOOGLE FORM REGISTRATION CONFIGURATION
   * =========================================================================
   * NOTE: As instructed in Part 7 of the Master Specification, enter the real
   * Google Form URLs here. If you have a single general registration form,
   * set it in 'general' or for each event individually.
   * If any specific link is left blank, the system falls back to 'general'.
   */
  GOOGLE_FORMS_CONFIG: {
    // General master Google Form for GANITH 2026
    general: "",

    // Individual event registration forms:
    treasureHunt: "https://docs.google.com/forms/d/e/1FAIpQLSfiyKUbbzMTjWvnVW8hP-UcKVnrTG-z8klxGjaajcH09Wm0Bw/viewform",      // Elementals Treasure Hunt (Dec 17, 11:00 AM - 4:00 PM)
    mathsSprint: "https://docs.google.com/forms/d/e/1FAIpQLSdhb7aIyeHcsb-48-RyzA_SeMdBDCtpSeoKNZXvML1v5xAEAA/viewform",       // MathsSprint: Think or Sink (Dec 18, 11:00 AM - 4:00 PM)
    chess: "https://docs.google.com/forms/d/e/1FAIpQLScSKhA8kbnNeea7ynGHGO-O1gHOZGSnIAq39f-qgmdBxFgOCQ/viewform",             // Chess Tournament (Dec 18, 11:00 AM onwards)
    escapeMatrix: "https://docs.google.com/forms/d/e/1FAIpQLSf3NvzVhwm9NponCQasNOBr2QUKbgNXPdamHvAYLFCjPcOYag/viewform",      // Escape the Matrix (Dec 18, 11:00 AM - 4:00 PM)
    stumbleGuys: "https://docs.google.com/forms/d/e/1FAIpQLSccTyYdvL-Jo2WatWzKGSHlPVbaRaG_TBzEwtk-mRx4imomNA/viewform",       // Stumble Guys (Dec 18, 4:00 PM onwards)
    spinTheWheel: "https://docs.google.com/forms/d/e/1FAIpQLScaJy0_2aG4gQ5_ElKYd8__CBcWRwzWzVgR6-Y4cghN1cfBIA/viewform",      // Spin & Win (Dec 18, 11:00 AM - 4:00 PM)
    seminar: "https://docs.google.com/forms/d/e/1FAIpQLSfx0oMc26CpqNYMt-qyS2brpsTmbQ20U-cFQoTBrF1NUAyULQ/viewform",           // Seminar on Capital Markets (Dec 17, 12:00 PM)
    inauguration: "https://docs.google.com/forms/d/e/1FAIpQLSePLJ7GZwU8dASc8kHaIetxH7b8tWz-eCeDISM9Q_6B7h7Zuw/viewform"       // Inauguration & Orientation (Dec 17, 11:00 AM)
  },

  /**
   * Helper to resolve Google Form URL for an event
   * @param {string} eventKey - e.g., 'treasureHunt', 'mathsSprint', etc.
   * @returns {string|null}
   */
  getRegistrationUrl: function(eventKey) {
    const specificUrl = this.GOOGLE_FORMS_CONFIG[eventKey];
    if (specificUrl && specificUrl.trim().length > 0) {
      return specificUrl.trim();
    }
    const generalUrl = this.GOOGLE_FORMS_CONFIG.general;
    if (generalUrl && generalUrl.trim().length > 0) {
      return generalUrl.trim();
    }
    return null;
  },

  /**
   * Element definitions and theme palette
   */
  ELEMENTS: {
    agni: {
      id: "agni",
      name: "Agni",
      title: "Fire – Energy, Transformation & Fractal Dynamics",
      symbol: "🔥",
      color: "#ff5722",
      accent: "#ff9800",
      glow: "rgba(255, 87, 34, 0.4)",
      mathConcept: "Fractal Dimensions & Thermodynamic Entropy Equations",
      description: "Agni represents the transformative ignition of mathematical logic, dynamic fractals, and chaotic energy evolving into elegant order."
    },
    jal: {
      id: "jal",
      name: "Jal",
      title: "Water – Flow, Continuity & Wave Topology",
      symbol: "🌊",
      color: "#00d2ff",
      accent: "#0077b6",
      glow: "rgba(0, 210, 255, 0.4)",
      mathConcept: "Navier-Stokes Equations, Sine Harmonics & Riemann Surfaces",
      description: "Jal represents fluid geometry, rolling sine wave harmonics, and continuous topological transformations that adapt without rupture."
    },
    prithvi: {
      id: "prithvi",
      name: "Prithvi",
      title: "Earth – Structure, Crystallography & Discrete Geometry",
      symbol: "🌍",
      color: "#10b981",
      accent: "#059669",
      glow: "rgba(16, 185, 129, 0.4)",
      mathConcept: "Platonic Solids, Geodesic Lattices & Tessellation",
      description: "Prithvi grounds the cosmos in crystalline lattices, Euclidean polyhedra, and resilient structural foundations of geometry."
    },
    vayu: {
      id: "vayu",
      name: "Vayu",
      title: "Air – Velocity, Vector Fields & Streamline Flow",
      symbol: "💨",
      color: "#a5f3fc",
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.4)",
      mathConcept: "Curl, Divergence, Vector Calculus & Fibonacci Spirals",
      description: "Vayu is the breath of motion, sweeping through space with mathematical streamlines, atmospheric vortices, and aerodynamic curvature."
    },
    akash: {
      id: "akash",
      name: "Akash",
      title: "Space – Eternity, Keplerian Orbits & Cosmic Manifolds",
      symbol: "🌌",
      color: "#a855f7",
      accent: "#7c3aed",
      glow: "rgba(168, 85, 247, 0.4)",
      mathConcept: "N-Body Gravitational Dynamics & Riemannian Curvature",
      description: "Akash encompasses the infinite vacuum where celestial bodies glide along elliptical paths governed by celestial mechanics and cosmic order."
    }
  }
};


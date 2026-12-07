export const careerData = {
  culture: {
    title: "Our Work Culture",
    description: "At Aravalli Greens, we believe that exceptional architecture emerges from a studio culture rooted in curiosity, collaboration, and continuous learning. Our practice in New Delhi brings together diverse talents united by a commitment to design excellence and contextual sensitivity.",
    values: [
      {
        title: "Design Rigor",
        description: "Every project, regardless of scale, receives the same depth of inquiry and iterative refinement. We question assumptions and push boundaries."
      },
      {
        title: "Contextual Intelligence",
        description: "We design for the specific - the climate, culture, and topography of Delhi NCR. Our work responds to the Aravalli landscape, not generic trends."
      },
      {
        title: "Collaborative Spirit",
        description: "Architecture is a team sport. We foster open dialogue across disciplines - architects, interior designers, engineers, and consultants."
      },
      {
        title: "Continuous Growth",
        description: "Regular design critiques, site visits, workshops, and conference participation keep our team at the forefront of practice."
      },
      {
        title: "Work-Life Balance",
        description: "We respect personal time and encourage sustainable work practices. A well-rested mind designs better buildings."
      }
    ],
    benefits: [
      "Competitive salary with annual performance review",
      "Health insurance for employee + family",
      "Professional development allowance (₹50,000/year)",
      "Paid registration fees for COA/IIA membership",
      "Flexible working hours with hybrid option",
      "Annual studio retreat to architectural destinations",
      "Site visit travel allowance",
      "Subscription to architectural journals & databases"
    ]
  },
  positions: [
    {
      id: "junior-interior-architect",
      title: "Junior Interior Architect",
      type: "Full-time",
      location: "New Delhi (Hauz Khas Enclave)",
      experience: "1-3 years",
      description: "We are seeking a passionate Junior Interior Architect to join our growing interior design team. You will work on luxury residential and boutique commercial projects across Delhi NCR, contributing to design development, material research, and construction documentation.",
      responsibilities: [
        "Assist in concept development and design presentations for interior projects",
        "Prepare construction drawings, detailing, and BOQs under senior guidance",
        "Research and specify materials, finishes, and FF&E for residential interiors",
        "Coordinate with vendors, contractors, and consultants during execution",
        "Create 3D visualizations and mood boards for client presentations",
        "Participate in site visits and quality inspections"
      ],
      requirements: [
        "B.Arch or B.Des (Interior) from a recognized institution",
        "1-3 years experience in residential interior design practice",
        "Proficiency in AutoCAD, SketchUp, Adobe Creative Suite",
        "Working knowledge of Revit, Lumion, or Enscape preferred",
        "Strong understanding of materials, joinery, and detailing",
        "Excellent visual communication and presentation skills",
        "COA registration (or eligible) preferred"
      ],
      postedDate: "2025-11-15",
      deadline: "2026-01-15"
    },
    {
      id: "senior-project-architect",
      title: "Senior Project Architect",
      type: "Full-time",
      location: "New Delhi (Hauz Khas Enclave)",
      experience: "6-10 years",
      description: "We are looking for an experienced Senior Project Architect to lead residential architecture projects from concept through construction administration. You will manage project teams, coordinate with consultants, and ensure design quality and delivery excellence.",
      responsibilities: [
        "Lead design development for residential architecture projects (3,000-10,000 sq. ft.)",
        "Manage project team of 3-5 architects and coordinate with consultants",
        "Oversee statutory approvals (DDA, MCD, fire, environmental) in Delhi NCR",
        "Prepare and review construction documents, specifications, and schedules",
        "Conduct regular site inspections and resolve technical issues on site",
        "Manage client relationships and present design progress at key milestones",
        "Mentor junior architects and foster design excellence in the studio"
      ],
      requirements: [
        "B.Arch from a recognized institution (M.Arch preferred)",
        "6-10 years experience in residential architecture in Delhi NCR",
        "Proven track record of 3+ completed residential projects as Project Architect",
        "Expert proficiency in AutoCAD, Revit, Rhino/Grasshopper",
        "Deep knowledge of NBC, DDA bylaws, and local construction practices",
        "Strong leadership, communication, and client management skills",
        "COA registration mandatory"
      ],
      postedDate: "2025-11-10",
      deadline: "2026-01-10"
    },
    {
      id: "architectural-intern",
      title: "Architectural Intern",
      type: "Internship (6 months)",
      location: "New Delhi (Hauz Khas Enclave)",
      experience: "Final year B.Arch / Recent graduate",
      description: "A structured internship program for final-year architecture students or recent graduates. You will rotate through design, documentation, and site exposure across our residential and interior projects.",
      responsibilities: [
        "Assist in design research, concept modeling, and presentation preparation",
        "Support construction drawing production under supervision",
        "Participate in material research and library maintenance",
        "Accompany senior architects on site visits and document observations",
        "Contribute to studio competitions and internal design charrettes"
      ],
      requirements: [
        "Currently in final year of B.Arch or recent graduate (2024-2025)",
        "Strong portfolio demonstrating design thinking and representation skills",
        "Proficiency in AutoCAD, SketchUp, Adobe Creative Suite",
        "Eagerness to learn and contribute in a fast-paced studio environment",
        "Availability for 6-month full-time internship"
      ],
      postedDate: "2025-11-20",
      deadline: "2026-01-31"
    }
  ],
  applicationFields: [
    { name: "fullName", label: "Full Name", type: "text", required: true, placeholder: "Your full name" },
    { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@example.com" },
    { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "+91 98765 43210" },
    { name: "roleApplied", label: "Role Applied For", type: "select", required: true, options: [
      { value: "", label: "Select a position" },
      { value: "junior-interior-architect", label: "Junior Interior Architect" },
      { value: "senior-project-architect", label: "Senior Project Architect" },
      { value: "architectural-intern", label: "Architectural Intern" }
    ]},
    { name: "experience", label: "Years of Experience", type: "text", required: true, placeholder: "e.g., 3 years in residential interiors" },
    { name: "portfolioUrl", label: "Portfolio / Resume URL", type: "url", required: true, placeholder: "https://your-portfolio.com or Google Drive link" },
    { name: "coverNote", label: "Cover Note", type: "textarea", required: true, placeholder: "Tell us why you're a great fit for Aravalli Greens...", rows: 5 }
  ]
};
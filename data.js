// Project Data
const projects = [
  {
    id: "1",
    title: "Community Education Initiative",
    category: "Education",
    description: "Providing free educational workshops and tutoring services to underprivileged communities in Istanbul.",
    fullDescription: "Our Community Education Initiative aims to bridge the educational gap by offering free workshops, tutoring sessions, and educational resources to students from underprivileged backgrounds. University students and faculty members from health and technology departments volunteer their time to mentor and teach various subjects, helping young learners reach their full potential.",
    image: "https://images.unsplash.com/photo-1762158007836-25d13ab34c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjB3b3Jrc2hvcCUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzE3NzA4MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "September 2025 - Ongoing",
    status: "ongoing",
    participants: 150,
    impact: "Over 500 students have received educational support",
    goals: [
      "Improve literacy rates in underserved communities",
      "Provide mentorship opportunities for university students",
      "Create sustainable learning programs",
      "Establish partnerships with local schools"
    ],
    outcomes: [
      "95% improvement in student performance",
      "120 volunteer educators trained",
      "15 community learning centers established"
    ]
  },
  {
    id: "2",
    title: "Green Campus - Environmental Sustainability",
    category: "Environment",
    description: "Campus-wide sustainability initiative focused on tree planting, recycling programs, and environmental awareness.",
    fullDescription: "The Green Campus project transforms İstanbul Sağlık ve Teknoloji Üniversitesi into a model of environmental sustainability. Through tree planting campaigns, comprehensive recycling programs, and renewable energy initiatives, we're reducing our carbon footprint while educating the community about environmental stewardship.",
    image: "https://images.unsplash.com/photo-1758599668356-c8c919e24dda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudGFsJTIwc3VzdGFpbmFiaWxpdHklMjB0cmVlJTIwcGxhbnRpbmd8ZW58MXx8fHwxNzcxNzcwODE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "January 2025 - Ongoing",
    status: "ongoing",
    participants: 300,
    impact: "1,200 trees planted, 40% reduction in campus waste",
    goals: [
      "Plant 2,000 trees across campus by 2027",
      "Achieve 60% waste recycling rate",
      "Install solar panels on all university buildings",
      "Create biodiversity gardens"
    ],
    outcomes: [
      "40% reduction in carbon emissions",
      "300 tons of waste recycled annually",
      "Campus recognized as Green University"
    ]
  },
  {
    id: "3",
    title: "Food Security & Nutrition Program",
    category: "Social Welfare",
    description: "Addressing food insecurity through donation drives, community kitchens, and nutrition education programs.",
    fullDescription: "Our Food Security & Nutrition Program tackles food insecurity in Istanbul's vulnerable communities. We organize food donation drives, operate community kitchens, and provide nutrition education to ensure families have access to healthy, nutritious meals.",
    image: "https://images.unsplash.com/photo-1593113630400-ea4288922497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZG9uYXRpb24lMjBjaGFyaXR5fGVufDF8fHx8MTc3MTc0MjQwNXww&ixlib=rb-4.1.0&q=80&w=1080",
    date: "March 2025 - Ongoing",
    status: "ongoing",
    participants: 200,
    impact: "15,000 meals served, 500 families supported monthly",
    goals: [
      "Establish 5 community kitchen locations",
      "Provide nutrition education to 1,000 families",
      "Partner with local farms for fresh produce",
      "Reduce food waste through redistribution"
    ],
    outcomes: [
      "85% of participant families report improved food security",
      "20 tons of food rescued from waste",
      "Community nutrition workshops held weekly"
    ]
  },
  {
    id: "4",
    title: "Healthcare Access for All",
    category: "Health",
    description: "Free health screenings, medical consultations, and health awareness campaigns for underserved populations.",
    fullDescription: "The Healthcare Access for All initiative brings medical services to communities with limited healthcare access. Medical students and healthcare professionals volunteer to provide free health screenings, consultations, and health education, ensuring everyone has access to basic healthcare services.",
    image: "https://images.unsplash.com/photo-1706806595099-f07588729caf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMHZvbHVudGVlcnN8ZW58MXx8fHwxNzcxNzcwODE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "June 2025 - Ongoing",
    status: "ongoing",
    participants: 120,
    impact: "3,000 health screenings conducted, 800 people treated",
    goals: [
      "Conduct monthly health camps in 10 neighborhoods",
      "Provide preventive healthcare education",
      "Create mobile health units",
      "Train community health advocates"
    ],
    outcomes: [
      "Early detection of health issues in 25% of screenings",
      "100+ medical volunteers engaged",
      "5 mobile health clinics operational"
    ]
  },
  {
    id: "5",
    title: "Digital Literacy for Seniors",
    category: "Technology",
    description: "Teaching digital skills to elderly community members to help them navigate the modern digital world.",
    fullDescription: "This program empowers senior citizens with essential digital skills, from using smartphones and tablets to navigating online services and staying connected with family. Our volunteers provide patient, one-on-one instruction tailored to each individual's pace.",
    image: "https://images.unsplash.com/photo-1758599667729-a6f0f8bd213b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHZvbHVudGVlcmluZyUyMGNvbW11bml0eSUyMHNlcnZpY2V8ZW58MXx8fHwxNzcxNjgzNjU5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "April 2025 - December 2026",
    status: "ongoing",
    participants: 80,
    impact: "250 seniors trained in digital skills",
    goals: [
      "Train 500 seniors by end of 2026",
      "Create easy-to-follow digital guides in Turkish",
      "Establish weekly practice sessions",
      "Reduce digital divide among elderly"
    ],
    outcomes: [
      "90% of participants now use smartphones confidently",
      "Digital literacy guides distributed to 30 senior centers",
      "Participants report improved social connectivity"
    ]
  },
  {
    id: "6",
    title: "Refugee Integration Support",
    category: "Social Integration",
    description: "Language classes, job training, and cultural integration programs for refugees and asylum seekers.",
    fullDescription: "Our Refugee Integration Support program helps refugees and asylum seekers integrate into Turkish society through Turkish language classes, vocational training, legal assistance, and cultural orientation programs. We work to create a welcoming community where everyone can thrive.",
    image: "https://images.unsplash.com/photo-1762158007836-25d13ab34c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjB3b3Jrc2hvcCUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzE3NzA4MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    date: "February 2025 - Ongoing",
    status: "ongoing",
    participants: 100,
    impact: "400 refugees supported, 60% employment success rate",
    goals: [
      "Provide Turkish language classes to 600 individuals",
      "Offer vocational training in 10 different trades",
      "Connect refugees with employment opportunities",
      "Create community support networks"
    ]
  }
];

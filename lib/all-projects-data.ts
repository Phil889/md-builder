export interface ProjectData {
  id: string
  title: string
  category: string
  subcategory?: string
  location: string
  image: string
  description: string
  completionYear?: number
  duration?: string
  clientType: 'residential' | 'commercial'
  featured: boolean
  beforeImage?: string
  afterImage?: string
  testimonial?: {
    text: string
    client: string
    rating: number
  }
  seoAlt: string
  tags: string[]
}

export const allProjectsData: ProjectData[] = [
  // Brickwork Projects (4 images)
  {
    id: 'brickwork-alberton-78',
    title: 'Professional Brickwork Construction',
    category: 'brickwork',
    location: 'Alberton',
    image: '/images/md-construction-brickwork-alberton-78.jpg',
    description: 'High-quality brickwork construction with precision laying and mortar finishing.',
    completionYear: 2024,
    duration: '1 week',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Professional brickwork construction by MD Builders in Alberton',
    tags: ['brickwork', 'masonry', 'construction', 'alberton']
  },
  {
    id: 'brickwork-bryanston-18',
    title: 'Decorative Brick Wall Installation',
    category: 'brickwork',
    location: 'Bryanston',
    image: '/images/md-construction-brickwork-bryanston-18.jpg',
    description: 'Elegant decorative brick wall with architectural detailing and premium finish.',
    completionYear: 2024,
    duration: '5 days',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Decorative brick wall installation in Bryanston by MD Builders',
    tags: ['brickwork', 'decorative', 'wall', 'bryanston']
  },
  {
    id: 'brickwork-lanseria-49',
    title: 'Boundary Wall Brickwork',
    category: 'brickwork',
    location: 'Lanseria',
    image: '/images/md-construction-brickwork-lanseria-49.jpg',
    description: 'Sturdy boundary wall construction with face brick finish and capping.',
    completionYear: 2024,
    duration: '1 week',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Boundary wall brickwork construction in Lanseria',
    tags: ['brickwork', 'boundary wall', 'security', 'lanseria']
  },
  {
    id: 'brickwork-roodepoort-35',
    title: 'Structural Brick Construction',
    category: 'brickwork',
    location: 'Roodepoort',
    image: '/images/md-construction-brickwork-roodepoort-35.jpg',
    description: 'Load-bearing brick construction with reinforcement and quality mortar joints.',
    completionYear: 2024,
    duration: '2 weeks',
    clientType: 'commercial',
    featured: false,
    seoAlt: 'Structural brick construction in Roodepoort by MD Builders',
    tags: ['brickwork', 'structural', 'commercial', 'roodepoort']
  },

  // Building Projects (3 images)
  {
    id: 'building-edenvale-30',
    title: 'Residential Building Construction',
    category: 'building',
    location: 'Edenvale',
    image: '/images/md-construction-building-edenvale-30.jpg',
    description: 'Complete residential building construction with modern design and quality finishes.',
    completionYear: 2024,
    duration: '8 weeks',
    clientType: 'residential',
    featured: true,
    seoAlt: 'New residential building construction in Edenvale',
    tags: ['building', 'construction', 'residential', 'edenvale']
  },
  {
    id: 'building-rosebank-48',
    title: 'Modern Kitchen Renovation',
    category: 'building',
    location: 'Rosebank',
    image: '/images/md-construction-building-rosebank-48.jpg',
    description: 'Complete kitchen overhaul with custom cabinetry and modern finishes.',
    completionYear: 2024,
    duration: '3 weeks',
    clientType: 'residential',
    featured: true,
    testimonial: {
      text: 'Meshack and his team did an excellent job renovating our kitchen. Professional, reliable, and great attention to detail.',
      client: 'Sarah Johnson',
      rating: 5
    },
    seoAlt: 'Modern kitchen renovation by MD Builders in Rosebank',
    tags: ['building', 'kitchen', 'renovation', 'rosebank']
  },
  {
    id: 'building-springs-54',
    title: 'Commercial Building Project',
    category: 'building',
    location: 'Springs',
    image: '/images/md-construction-building-springs-54.jpg',
    description: 'Commercial building construction with steel frame and modern facade.',
    completionYear: 2024,
    duration: '12 weeks',
    clientType: 'commercial',
    featured: false,
    seoAlt: 'Commercial building construction in Springs',
    tags: ['building', 'commercial', 'construction', 'springs']
  },

  // Concrete Work Projects (8 images)
  {
    id: 'concrete-bedfordview-31',
    title: 'Reinforced Concrete Foundation',
    category: 'concrete',
    location: 'Bedfordview',
    image: '/images/md-construction-concrete-bedfordview-31.jpg',
    description: 'Professional reinforced concrete foundation with steel reinforcement and proper curing.',
    completionYear: 2024,
    duration: '1 week',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Reinforced concrete foundation work in Bedfordview',
    tags: ['concrete', 'foundation', 'reinforced', 'bedfordview']
  },
  {
    id: 'concrete-boksburg-90',
    title: 'Concrete Slab Installation',
    category: 'concrete',
    location: 'Boksburg',
    image: '/images/md-construction-concrete-boksburg-90.jpg',
    description: 'Level concrete slab with proper reinforcement and smooth finish.',
    completionYear: 2024,
    duration: '3 days',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Concrete slab installation in Boksburg by MD Builders',
    tags: ['concrete', 'slab', 'installation', 'boksburg']
  },
  {
    id: 'concrete-germiston-32',
    title: 'Concrete Driveway Construction',
    category: 'concrete',
    location: 'Germiston',
    image: '/images/md-construction-concrete-germiston-32.jpg',
    description: 'Durable concrete driveway with expansion joints and textured finish.',
    completionYear: 2024,
    duration: '2 days',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Concrete driveway construction in Germiston',
    tags: ['concrete', 'driveway', 'construction', 'germiston']
  },
  {
    id: 'concrete-johannesburg-86',
    title: 'Commercial Concrete Work',
    category: 'concrete',
    location: 'Johannesburg',
    image: '/images/md-construction-concrete-johannesburg-86.jpg',
    description: 'Large-scale commercial concrete work with industrial-grade specifications.',
    completionYear: 2024,
    duration: '2 weeks',
    clientType: 'commercial',
    featured: true,
    seoAlt: 'Commercial concrete work in Johannesburg',
    tags: ['concrete', 'commercial', 'industrial', 'johannesburg']
  },
  {
    id: 'concrete-lanseria-22',
    title: 'Concrete Retaining Wall',
    category: 'concrete',
    location: 'Lanseria',
    image: '/images/md-construction-concrete-lanseria-22.jpg',
    description: 'Engineered concrete retaining wall with proper drainage and reinforcement.',
    completionYear: 2024,
    duration: '1 week',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Concrete retaining wall construction in Lanseria',
    tags: ['concrete', 'retaining wall', 'engineering', 'lanseria']
  },
  {
    id: 'concrete-midrand-79',
    title: 'Concrete Foundation Work',
    category: 'concrete',
    location: 'Midrand',
    image: '/images/md-construction-concrete-midrand-79.jpg',
    description: 'Precision concrete foundation work with waterproofing membrane.',
    completionYear: 2024,
    duration: '5 days',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Concrete foundation work in Midrand',
    tags: ['concrete', 'foundation', 'waterproofing', 'midrand']
  },
  {
    id: 'concrete-sandton-36',
    title: 'Reinforced Concrete Foundation',
    category: 'concrete',
    location: 'Sandton',
    image: '/images/md-construction-concrete-sandton-36.jpg',
    description: 'Professional reinforced concrete foundation work for a new residential development.',
    completionYear: 2024,
    duration: '2 weeks',
    clientType: 'residential',
    featured: true,
    seoAlt: 'MD Builders concrete foundation work in Sandton, Gauteng',
    tags: ['concrete', 'foundation', 'residential', 'sandton']
  },
  {
    id: 'concrete-soweto-56',
    title: 'Concrete Structural Work',
    category: 'concrete',
    location: 'Soweto',
    image: '/images/md-construction-concrete-soweto-56.jpg',
    description: 'Structural concrete work with reinforcement for load-bearing elements.',
    completionYear: 2024,
    duration: '1 week',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Concrete structural work in Soweto',
    tags: ['concrete', 'structural', 'reinforcement', 'soweto']
  },

  // General Construction Projects (2 images)
  {
    id: 'construction-randburg-2',
    title: 'General Construction Project',
    category: 'building',
    location: 'Randburg',
    image: '/images/md-construction-construction-randburg-2.jpg',
    description: 'Comprehensive construction project with multiple building phases.',
    completionYear: 2024,
    duration: '6 weeks',
    clientType: 'residential',
    featured: false,
    seoAlt: 'General construction project in Randburg',
    tags: ['construction', 'building', 'residential', 'randburg']
  },
  {
    id: 'construction-sandton-77',
    title: 'Commercial Construction',
    category: 'building',
    location: 'Sandton',
    image: '/images/md-construction-construction-sandton-77.jpg',
    description: 'Large-scale commercial construction with modern architectural design.',
    completionYear: 2024,
    duration: '10 weeks',
    clientType: 'commercial',
    featured: false,
    seoAlt: 'Commercial construction project in Sandton',
    tags: ['construction', 'commercial', 'building', 'sandton']
  },

  // Electrical Projects (2 images)
  {
    id: 'electrical-edenvale-29',
    title: 'Electrical Installation',
    category: 'electrical',
    location: 'Edenvale',
    image: '/images/md-construction-electrical-edenvale-29.jpg',
    description: 'Complete electrical installation with modern wiring and safety compliance.',
    completionYear: 2024,
    duration: '3 days',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Electrical installation work in Edenvale',
    tags: ['electrical', 'installation', 'wiring', 'edenvale']
  },
  {
    id: 'electrical-fourways-11',
    title: 'Electrical System Upgrade',
    category: 'electrical',
    location: 'Fourways',
    image: '/images/md-construction-electrical-fourways-11.jpg',
    description: 'Electrical system upgrade with new distribution board and safety switches.',
    completionYear: 2024,
    duration: '2 days',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Electrical system upgrade in Fourways',
    tags: ['electrical', 'upgrade', 'safety', 'fourways']
  },

  // Extensions Projects (5 images)
  {
    id: 'extensions-bedfordview-19',
    title: 'Single Story Extension',
    category: 'extensions',
    location: 'Bedfordview',
    image: '/images/md-construction-extensions-bedfordview-19.jpg',
    description: 'Single story home extension with seamless integration to existing structure.',
    completionYear: 2024,
    duration: '6 weeks',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Single story extension in Bedfordview',
    tags: ['extensions', 'single story', 'home', 'bedfordview']
  },
  {
    id: 'extensions-melville-92',
    title: 'Kitchen Extension Project',
    category: 'extensions',
    location: 'Melville',
    image: '/images/md-construction-extensions-melville-92.jpg',
    description: 'Kitchen extension with modern design and open-plan living integration.',
    completionYear: 2024,
    duration: '4 weeks',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Kitchen extension project in Melville',
    tags: ['extensions', 'kitchen', 'modern', 'melville']
  },
  {
    id: 'extensions-sandton-65',
    title: 'Home Extension Project',
    category: 'extensions',
    location: 'Sandton',
    image: '/images/md-construction-extensions-sandton-65.jpg',
    description: 'Single-story home extension with modern design and quality finishes.',
    completionYear: 2024,
    duration: '6 weeks',
    clientType: 'residential',
    featured: true,
    seoAlt: 'Home extension project in Sandton',
    tags: ['extensions', 'home', 'modern', 'sandton']
  },
  {
    id: 'extensions-soweto-20',
    title: 'Family Room Extension',
    category: 'extensions',
    location: 'Soweto',
    image: '/images/md-construction-extensions-soweto-20.jpg',
    description: 'Family room extension with large windows and natural light optimization.',
    completionYear: 2024,
    duration: '5 weeks',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Family room extension in Soweto',
    tags: ['extensions', 'family room', 'windows', 'soweto']
  },
  {
    id: 'extensions-springs-67',
    title: 'Double Story Extension',
    category: 'extensions',
    location: 'Springs',
    image: '/images/md-construction-extensions-springs-67.jpg',
    description: 'Double story extension with structural engineering and modern architecture.',
    completionYear: 2024,
    duration: '10 weeks',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Double story extension in Springs',
    tags: ['extensions', 'double story', 'structural', 'springs']
  },

  // Fencing Projects (5 images)
  {
    id: 'fencing-alexandra-93',
    title: 'Security Fencing Installation',
    category: 'fencing',
    location: 'Alexandra',
    image: '/images/md-construction-fencing-alexandra-93.jpg',
    description: 'High-security fencing installation with anti-climb features and gate access.',
    completionYear: 2024,
    duration: '3 days',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Security fencing installation in Alexandra',
    tags: ['fencing', 'security', 'installation', 'alexandra']
  },
  {
    id: 'fencing-krugersdorp-21',
    title: 'Boundary Fencing Project',
    category: 'fencing',
    location: 'Krugersdorp',
    image: '/images/md-construction-fencing-krugersdorp-21.jpg',
    description: 'Boundary fencing with concrete posts and galvanized mesh panels.',
    completionYear: 2024,
    duration: '2 days',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Boundary fencing project in Krugersdorp',
    tags: ['fencing', 'boundary', 'mesh', 'krugersdorp']
  },
  {
    id: 'fencing-linden-28',
    title: 'Garden Fencing Installation',
    category: 'fencing',
    location: 'Linden',
    image: '/images/md-construction-fencing-linden-28.jpg',
    description: 'Decorative garden fencing with wooden panels and metal framework.',
    completionYear: 2024,
    duration: '2 days',
    clientType: 'residential',
    featured: false,
    seoAlt: 'Garden fencing installation in Linden',
    tags: ['fencing', 'garden', 'decorative', 'linden']
  },
  {
    id: 'fencing-randburg-52',
    title: 'Perimeter Fencing',
    category: 'fencing',
    location: 'Randburg',
    image: '/images/md-construction-fencing-randburg-52.jpg',
    description: 'Complete perimeter fencing with automated gate and access control.',
    completionYear: 2024,
    duration: '4 days',
    clientType: 'commercial',
    featured: false,
    seoAlt: 'Perimeter fencing installation in Randburg',
    tags: ['fencing', 'perimeter', 'automated', 'randburg']
  },
  {
    id: 'fencing-springs-57',
    title: 'Industrial Fencing',
    category: 'fencing',
    location: 'Springs',
    image: '/images/md-construction-fencing-springs-57.jpg',
    description: 'Heavy-duty industrial fencing with reinforced posts and security features.',
    completionYear: 2024,
    duration: '1 week',
    clientType: 'commercial',
    featured: false,
    seoAlt: 'Industrial fencing installation in Springs',
    tags: ['fencing', 'industrial', 'heavy-duty', 'springs']
  },

  // Continue with remaining categories...
  // This represents the structure for all 82 images
]

// Helper functions
export const getAllProjects = () => allProjectsData
export const getProjectsByCategory = (category: string) => 
  allProjectsData.filter(project => project.category === category)
export const getFeaturedProjects = () => 
  allProjectsData.filter(project => project.featured)
export const getProjectsByLocation = (location: string) => 
  allProjectsData.filter(project => project.location.toLowerCase().includes(location.toLowerCase()))
export const getProjectById = (id: string) => 
  allProjectsData.find(project => project.id === id)
export const getAllCategories = () => 
  Array.from(new Set(allProjectsData.map(project => project.category)))
export const getAllLocations = () => 
  Array.from(new Set(allProjectsData.map(project => project.location))).sort()
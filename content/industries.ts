export interface IndustryData {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  body: string[];
  keyRisks: string[];
  trainingTopics: string[];
  metaTitle: string;
  metaDescription: string;
}

export const industries: IndustryData[] = [
  {
    slug: 'healthcare',
    name: 'Healthcare',
    headline: 'Manual Handling Training for Healthcare Workers',
    intro:
      'Healthcare and nursing home employees face some of the most complex and high-risk manual handling challenges of any sector, including patient transfers, repositioning, and equipment handling. Specialised training reduces musculoskeletal injury rates and ensures compliance with HSA obligations for care settings.',
    body: [
      'Patient handling accounts for a significant proportion of manual handling injuries in Irish healthcare settings. Nursing staff, healthcare assistants, physiotherapists, and care home workers regularly support or move people who may be unable to cooperate fully, adding unpredictability to an already physically demanding task. The consequences of poor technique are serious — for both the worker and the patient.',
      'The Safety, Health and Welfare at Work (General Application) Regulations 2007 apply fully to healthcare environments. Employers must assess manual handling risks, eliminate them where possible, and provide adequate training where risks remain. For patient-handling tasks, this goes beyond generic manual handling instruction and requires content specific to the care context.',
      'Our healthcare manual handling training covers the principles of safe patient handling including the use of hoists, slide sheets, transfer boards, and stand-assist devices. Participants learn how to assess individual patient risk factors, communicate with the patient during a move, and apply correct ergonomic principles to minimise strain on the carer\'s spine and joints.',
      'The training also addresses the legal framework governing manual handling in healthcare, including employer duties, employee responsibilities, and how to document risk assessments in a care plan. Practical exercises are designed for the ward, care home, or community care setting as appropriate.',
      'Participants complete a written assessment and receive a manual handling certificate valid for 3 years. Refresher training is recommended when staff return after injury, join a new care setting, or when patient handling equipment changes.',
      'To arrange training for your healthcare or nursing home team, contact Collier Training Solutions. We can tailor the session to hospital, residential care, or home care environments and accommodate different staff grades within a single session.',
    ],
    keyRisks: [
      'Patient transfers between bed, chair, and trolley',
      'Assisting with ambulation and standing',
      'Repositioning immobile or bariatric patients',
      'Handling heavy medical equipment',
      'Repeated bending during personal care tasks',
    ],
    trainingTopics: [
      'Safe patient handling principles',
      'Hoist and sling selection and use',
      'Slide sheets and transfer boards',
      'Risk assessment in care plans',
      'Team handling techniques',
      'Post-injury return to work considerations',
    ],
    metaTitle: 'Manual Handling Training for Healthcare Workers Ireland',
    metaDescription: 'Specialist manual handling training for healthcare, nursing home and care sector workers in Ireland. Patient handling, hoists, HSA compliance. Book with Collier Training Solutions.',
  },
  {
    slug: 'warehouse-logistics',
    name: 'Warehouse & Logistics',
    headline: 'Manual Handling Training for Warehouse & Logistics',
    intro:
      'Warehouse and logistics operations are among the highest-risk environments for manual handling injuries in Ireland. From carton stacking and pallet handling to order picking and vehicle loading, the volume and repetition of handling tasks makes proper training essential for injury prevention and HSA compliance.',
    body: [
      'The warehousing and logistics sector sees a disproportionately high rate of manual handling-related injuries relative to other industries. Workers in distribution centres, fulfilment warehouses, cold stores, and logistics hubs regularly handle loads that are heavy, awkward, or require working in constrained postures. Without proper training, cumulative strain injuries and acute back injuries are a common outcome.',
      "Under Irish health and safety legislation, employers must assess manual handling risks and provide training before an employee undertakes any task with a significant manual handling component. For warehouse and logistics operations, this typically means training must be completed before an employee's first shift on the floor.",
      'Our warehouse and logistics manual handling training covers ergonomic lifting technique for uniform and irregular loads, team lifting and carrying protocols, the safe use of manual handling aids such as sack barrows, pump trucks, and roll cages, and workstation ergonomics for picking and packing tasks. Practical exercises use representative load types including cartons, sacks, and containers.',
      'The training includes guidance on recognising the early warning signs of musculoskeletal strain and understanding when to report discomfort before it becomes a serious injury. This is particularly valuable in high-throughput environments where workers may be reluctant to report minor symptoms.',
      'We deliver on-site at your warehouse or distribution centre, allowing the practical component to be conducted in the actual working environment with your equipment. This reinforces correct technique in context and addresses site-specific risk factors.',
      'Contact Collier Training Solutions to schedule training for your warehouse team. We can accommodate shift patterns, multiple sessions for large headcounts, and refresher training for existing staff.',
    ],
    keyRisks: [
      'Heavy carton and pallet handling',
      'Repetitive order picking',
      'Overhead reaching and stacking',
      'Vehicle loading and unloading',
      'Handling in restricted or cold environments',
    ],
    trainingTopics: [
      'Ergonomic lifting technique for varied loads',
      'Team lifting and two-person carrying',
      'Manual handling aids: pump trucks, sack barrows, roll cages',
      'Risk assessment for warehouse tasks',
      'Recognising and reporting early strain symptoms',
      'HSA compliance documentation',
    ],
    metaTitle: 'Manual Handling Training for Warehouse & Logistics Ireland',
    metaDescription: 'HSA-compliant manual handling training for warehouse, distribution and logistics workers across Ireland. On-site delivery. Book with Collier Training Solutions.',
  },
  {
    slug: 'construction',
    name: 'Construction',
    headline: 'Manual Handling Training for Construction Workers',
    intro:
      'Construction is one of the most physically demanding industries in Ireland, with manual handling being a primary contributor to workplace injuries on site. From block laying to plant operation and materials handling, every construction role carries manual handling risk that requires proper training and risk management.',
    body: [
      "Ireland's construction sector operates under significant health and safety scrutiny, with the Health and Safety Authority carrying out regular site inspections. Manual handling is identified as one of the key risk areas in construction, contributing to musculoskeletal disorders (MSDs) that account for substantial lost working time and compensation claims across the industry.",
      'Construction workers handle an enormous variety of loads in demanding conditions — concrete blocks, bags of cement, timber, steel reinforcement, roofing materials, and power tools — often in awkward positions, on uneven ground, or in confined spaces. The combination of load weight, awkward posture, and frequency of movement creates compounding risk.',
      'Our construction manual handling training is grounded in site reality, not generic office-focused content. We cover safe technique for the specific loads and tasks encountered in construction, including block and brick handling, sack handling, team carries, and the correct use of mechanical aids such as wheelbarrows, barrow boards, and trolleys.',
      'The training addresses the legal framework under the Safety, Health and Welfare at Work (Construction) Regulations and the General Application Regulations 2007, and explains how manual handling risk assessment integrates with your site safety statement and method statements.',
      'Practical exercises are hands-on, with instructors demonstrating and correcting technique in real time. Participants complete a written assessment and receive a manual handling certificate valid for 3 years. This certificate can be presented at HSA site inspections as evidence of worker training.',
      'We deliver on-site at construction sites across Ireland or at our Dunshaughlin facility. Contact Collier Training Solutions to arrange training for site inductions, refresher sessions, or standalone manual handling days.',
    ],
    keyRisks: [
      'Block and brick laying postures',
      'Bagged cement and aggregate handling',
      'Timber and steel handling',
      'Scaffolding component handling',
      'Materials handling on uneven ground',
    ],
    trainingTopics: [
      'Safe technique for construction-specific loads',
      'Team carrying on site',
      'Mechanical aid use: wheelbarrows, trolleys, hoist',
      'Risk assessment for construction tasks',
      'Site safety statement integration',
      'HSA inspection compliance',
    ],
    metaTitle: 'Manual Handling Training for Construction Workers Ireland',
    metaDescription: 'Construction-specific manual handling training across Ireland. On-site delivery, HSA-compliant, 3-year certificate. Suitable for site inductions. Book with Collier Training Solutions.',
  },
  {
    slug: 'office-retail',
    name: 'Office & Retail',
    headline: 'Manual Handling Training for Office & Retail',
    intro:
      'Manual handling in office and retail environments is frequently underestimated. Stock replenishment, filing, equipment moves, and delivery handling all carry real risk of injury. Irish employers in these sectors remain legally obligated to provide adequate manual handling training under the General Application Regulations 2007.',
    body: [
      "It is a common misconception that manual handling training is only necessary in physically demanding industries. Office and retail workers regularly handle loads that, while lighter on average than those in construction or warehousing, are handled frequently, often in awkward postures, and without the benefit of purpose-built lifting equipment. Cumulative strain injuries are a significant occupational health risk in both sectors.",
      "In retail, stock replenishment from delivery vehicles and storerooms involves repetitive handling of cartons, trays, and hanging stock. Warehouse backroom operations in large stores mirror distribution centre risks. In offices, moving boxes of documents, setting up meeting rooms, handling IT equipment, and accessing high or low filing can each create musculoskeletal strain if performed without proper technique.",
      "Under the Safety, Health and Welfare at Work (General Application) Regulations 2007, employers are required to assess manual handling risks and provide training regardless of sector. The fact that loads are lighter does not remove the obligation — it is the combination of weight, frequency, posture, and duration that determines risk, not weight alone.",
      'Our office and retail manual handling training is designed to be relatable and immediately applicable for workers in these environments. The theory session explains the legislation and the body\'s vulnerability to repetitive strain. The practical session covers correct technique for typical office and retail tasks including box handling, reaching, and carrying loads up stairs or on ramps.',
      'Participants also receive guidance on workstation ergonomics and how to integrate safe handling habits into daily work routines. The half-day course concludes with a written assessment, and successful participants receive a certificate valid for 3 years.',
      'We deliver on-site at your office or retail premises across Ireland, and can combine manual handling training with display screen equipment (DSE) or ergonomics awareness content if required. Contact Collier Training Solutions to discuss your specific needs.',
    ],
    keyRisks: [
      'Stock replenishment from delivery vehicles',
      'Backroom carton and pallet handling',
      'Carrying loads on stairs or split levels',
      'Filing and archive box handling',
      'IT equipment installation and relocation',
    ],
    trainingTopics: [
      'Safe technique for lighter, frequent loads',
      'Ergonomics for office and retail workstations',
      'Reaching, bending, and cumulative strain',
      'Risk assessment for office and retail tasks',
      'Legal obligations in non-industrial settings',
      'Team handling in retail environments',
    ],
    metaTitle: 'Manual Handling Training for Office & Retail Workers Ireland',
    metaDescription: 'Manual handling training for office and retail staff in Ireland. HSA-compliant, practical and relevant training for non-industrial workplaces. Book with Collier Training Solutions.',
  },
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  return industries.find((i) => i.slug === slug);
}

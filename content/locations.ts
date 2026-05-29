export interface LocationData {
  slug: string;
  city: string;
  county: string;
  headline: string;
  intro: string;
  body: string[];
  industries: string[];
  nearbyAreas: string[];
  metaTitle: string;
  metaDescription: string;
}

export const locations: LocationData[] = [
  {
    slug: 'dublin',
    city: 'Dublin',
    county: 'County Dublin',
    headline: 'Manual Handling Training Dublin',
    intro:
      'We deliver HSA-compliant manual handling training across Dublin City and County, serving businesses in every sector from distribution centres in West Dublin to healthcare facilities in the city centre. On-site delivery brings the course directly to your workplace, eliminating travel time for your team.',
    body: [
      "Dublin's diverse economy means manual handling risks exist across a wide range of industries. Warehouse and logistics operations along the M50 corridor, retail distribution in industrial estates, construction sites throughout the Greater Dublin Area, and the city's large healthcare and hospitality sectors all carry regular manual handling obligations for employers.",
      'Our Dublin training sessions are delivered on-site at your premises by experienced instructors. The half-day course covers the theory of safe manual handling, risk assessment under the Safety, Health and Welfare at Work (General Application) Regulations 2007, and a practical session with supervised exercises using your actual workplace tasks and equipment where possible.',
      'Participants complete a written assessment at the end of the session. Those who pass receive a manual handling certificate valid for 3 years. Refresher courses are available for employees whose certificates are approaching expiry.',
      'We serve all Dublin postcodes and surrounding areas including Swords, Tallaght, Blanchardstown, Clondalkin, Dundrum, Dún Laoghaire, and Finglas. For larger organisations, we can schedule multiple sessions to accommodate shift patterns.',
      'To arrange manual handling training in Dublin, contact Collier Training Solutions by phone or email, or use the booking link below. We will confirm availability and tailor the session to your team size and industry needs.',
    ],
    industries: ['Warehousing & Logistics', 'Healthcare & Nursing Homes', 'Construction', 'Retail & Hospitality', 'Manufacturing', 'Office Environments'],
    nearbyAreas: ['Swords', 'Tallaght', 'Blanchardstown', 'Clondalkin', 'Dundrum', 'Dún Laoghaire', 'Balbriggan', 'Lucan'],
    metaTitle: 'Manual Handling Training Dublin',
    metaDescription: 'HSA-compliant manual handling training delivered on-site across Dublin City and County. Half-day course, 3-year certificate, all sectors. Book with Collier Training Solutions.',
  },
  {
    slug: 'cork',
    city: 'Cork',
    county: 'County Cork',
    headline: 'Manual Handling Training Cork',
    intro:
      'Manual handling training delivered in Cork City and County, tailored to the region\'s major industries including pharmaceuticals, food production, construction, and port-side logistics. On-site delivery means your employees train in their own environment using familiar equipment.',
    body: [
      "Cork's economy is anchored by pharmaceutical manufacturing in the Little Island and Ringaskiddy corridors, food and beverage production, port logistics at Cork Harbour, and a growing construction sector. Each of these industries carries significant manual handling obligations, making regular, effective training essential for compliance and injury prevention.",
      'Our training covers the full requirements of the Safety, Health and Welfare at Work (General Application) Regulations 2007, including employer obligation to avoid manual handling risks where practicable, assess risks that cannot be avoided, and provide adequate training to employees. The half-day course balances regulatory content with hands-on practical technique.',
      'We deliver on-site at your Cork premises, adapting the practical component to the specific tasks your team performs. Whether that is carton stacking in a distribution centre, equipment handling in a production facility, or patient-moving techniques in a care home, the training is relevant and immediately applicable.',
      'A manual handling certificate valid for 3 years is awarded to participants who complete the assessment. Refresher training is available for employees updating expiring certificates or returning after injury.',
      'Collier Training Solutions travels to Cork and all surrounding areas including Cobh, Midleton, Ballincollig, Carrigaline, Mallow, and Fermoy. Contact us to arrange a session for your team.',
    ],
    industries: ['Pharmaceuticals & Biopharma', 'Food & Beverage Production', 'Port & Logistics', 'Construction', 'Healthcare', 'Retail'],
    nearbyAreas: ['Cobh', 'Midleton', 'Ballincollig', 'Carrigaline', 'Mallow', 'Fermoy', 'Youghal', 'Bandon'],
    metaTitle: 'Manual Handling Training Cork',
    metaDescription: 'HSA-compliant manual handling training in Cork City and County. On-site delivery for pharmaceutical, logistics, healthcare and construction sectors. Book with Collier Training Solutions.',
  },
  {
    slug: 'galway',
    city: 'Galway',
    county: 'County Galway',
    headline: 'Manual Handling Training Galway',
    intro:
      'Professional manual handling training across Galway City and County, serving the region\'s medical device manufacturing, construction, tourism, and healthcare sectors. We deliver directly to your workplace so your team trains in a familiar, task-relevant setting.',
    body: [
      "Galway is home to one of Ireland's largest concentrations of medical device and life sciences companies, particularly in Galway Business Park and the IDA Business Park. Manual handling is a daily reality on production lines, in warehouse dispatch areas, and throughout construction and hospitality operations across the city and county.",
      'Our training aligns with HSA guidance and the General Application Regulations 2007. Employees learn the principles of safe lifting and load handling, how to conduct a manual handling risk assessment, and practical techniques for the specific tasks they perform. The half-day format minimises disruption while ensuring comprehensive coverage.',
      'The practical component is hands-on and supervised, with instructors guiding correct technique, posture, and team-handling methods. Participants complete a written assessment and receive a manual handling certificate valid for 3 years on successful completion.',
      'We serve Galway City, Salthill, Oranmore, Tuam, Ballinasloe, Clifden, and surrounding areas. For businesses with multiple sites or large headcounts, we can arrange consecutive sessions to maintain operational continuity.',
      'To book manual handling training in Galway, contact Collier Training Solutions directly or visit the booking page. We are happy to discuss specific industry requirements and schedule sessions around your shift patterns.',
    ],
    industries: ['Medical Devices & Life Sciences', 'Construction', 'Tourism & Hospitality', 'Healthcare', 'Retail & Distribution', 'Agriculture'],
    nearbyAreas: ['Oranmore', 'Salthill', 'Tuam', 'Ballinasloe', 'Loughrea', 'Athenry', 'Clifden', 'Headford'],
    metaTitle: 'Manual Handling Training Galway',
    metaDescription: 'HSA-compliant manual handling training in Galway. On-site delivery for medical device, construction, healthcare and hospitality sectors. 3-year certificate. Book today.',
  },
  {
    slug: 'limerick',
    city: 'Limerick',
    county: 'County Limerick',
    headline: 'Manual Handling Training Limerick',
    intro:
      'Manual handling training delivered on-site across Limerick City and County. We serve the region\'s manufacturing, logistics, healthcare, and construction sectors with HSA-aligned training that meets employer obligations under Irish health and safety law.',
    body: [
      "Limerick's industrial base spans aerospace and advanced manufacturing in the Shannon Free Zone, food processing in the county, logistics serving the Midwest region, and a growing construction sector driven by residential and commercial development. Manual handling injuries remain one of the most common causes of workplace absence in each of these sectors.",
      'Effective training goes beyond compliance. Employees who understand safe handling principles are less likely to suffer sprains, strains, and musculoskeletal injuries that lead to long-term absence and reduced productivity. Our training is practical, engaging, and directly applicable to the tasks your workforce performs.',
      'The half-day course covers theory, risk assessment, and hands-on practical technique with supervised exercises. All participants complete a written assessment. Successful candidates receive a manual handling certificate valid for 3 years, providing documented proof of training for HSA inspections and employer insurance requirements.',
      'We travel to Limerick City, Castletroy, Raheen, Dooradoyle, Annacotty, Shannon, Ennis, and surrounding Co. Limerick and Mid-West locations. On-site delivery means zero travel time for your team and the practical element can be conducted using your actual workplace equipment.',
      'Contact Collier Training Solutions to book or to discuss your team size, scheduling requirements, and any sector-specific content needs.',
    ],
    industries: ['Aerospace & Manufacturing', 'Food Processing', 'Logistics & Distribution', 'Healthcare', 'Construction', 'Education'],
    nearbyAreas: ['Castletroy', 'Raheen', 'Dooradoyle', 'Shannon', 'Ennis', 'Nenagh', 'Tipperary Town', 'Annacotty'],
    metaTitle: 'Manual Handling Training Limerick',
    metaDescription: 'HSA-compliant manual handling training in Limerick City and County. On-site delivery for manufacturing, logistics, healthcare and construction. Book with Collier Training Solutions.',
  },
  {
    slug: 'meath-dunshaughlin',
    city: 'Meath & Dunshaughlin',
    county: 'County Meath',
    headline: 'Manual Handling Training Meath',
    intro:
      'Our training facility is based in Dunshaughlin, Co. Meath, making us the most accessible manual handling training provider for businesses across County Meath, North Dublin, and the broader east Leinster region. Attend our facility or we come to you.',
    body: [
      "County Meath's economy includes significant agricultural activity, food processing, construction, retail, and a growing number of logistics and light manufacturing operations along the M3 corridor between Dublin and the north west. Dunshaughlin itself sits at the heart of this corridor, making our facility a practical choice for businesses throughout the county.",
      'Attending our Dunshaughlin training facility is an option for smaller teams or sole traders who prefer a dedicated off-site training environment. The facility is equipped for practical manual handling exercises and is accessible from Navan, Trim, Kells, Ashbourne, and Drogheda with good road links via the M3.',
      'For larger groups or businesses preferring minimum disruption, we deliver on-site at your premises anywhere in Co. Meath. The half-day course covers HSA-compliant theory, risk assessment, and supervised practical technique. Participants receive a 3-year certificate on passing the written assessment.',
      'Manual handling is particularly relevant in Meath for construction sites along major development corridors, agricultural and food production operations, nursing homes and healthcare facilities, warehouse and retail distribution, and the equine industry around Navan and the Curragh.',
      'As a Meath-based provider, we have strong familiarity with local industries and can schedule training around seasonal demands or construction project timelines. Contact us to discuss your needs and confirm availability.',
    ],
    industries: ['Agriculture & Food Production', 'Construction', 'Healthcare & Nursing Homes', 'Warehousing & Logistics', 'Retail', 'Equine Industry'],
    nearbyAreas: ['Navan', 'Trim', 'Kells', 'Ashbourne', 'Drogheda', 'Laytown', 'Ratoath', 'Enfield'],
    metaTitle: 'Manual Handling Training Meath & Dunshaughlin',
    metaDescription: 'Manual handling training in Co. Meath from our Dunshaughlin facility or on-site at your premises. HSA-compliant, 3-year certificate. Easy access from Dublin, Navan, Drogheda.',
  },
];

export function getLocationBySlug(slug: string): LocationData | undefined {
  return locations.find((l) => l.slug === slug);
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  date: string;
  readTime: string;
  category: string;
  body: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'manual-handling-risk-assessment-guide',
    title: 'A Practical Guide to Manual Handling Risk Assessment in Irish Workplaces',
    excerpt:
      'The General Application Regulations 2007 require employers to assess manual handling risks that cannot be avoided. This guide explains the four-factor framework — task, load, environment, individual — and how to document assessments effectively.',
    metaDescription:
      'How to conduct manual handling risk assessments in Ireland under S.I. No. 299 of 2007. Task, load, environment and individual factors explained for employers.',
    date: '2024-11-15',
    readTime: '7 min read',
    category: 'Compliance',
    body: [
      'Under the Safety, Health and Welfare at Work (General Application) Regulations 2007 (S.I. No. 299), Irish employers must avoid manual handling risks where practicable. Where risks cannot be eliminated, they must be assessed and reduced so far as is reasonably practicable. Training is a key control measure — but it sits alongside proper risk assessment, not instead of it.',
      'The Health and Safety Authority (HSA) recommends a structured approach based on four factors: the task, the load, the working environment, and the individual capability of the worker. Documenting your assessment creates evidence of compliance and helps you identify where training, equipment, or task redesign is needed.',
      'Start with the task. Consider how often the activity is performed, the distances loads are carried, whether twisting or reaching is involved, and whether team handling is required. Repetitive tasks with poor posture often carry higher risk than occasional heavy lifts performed correctly.',
      'Evaluate the load itself — weight, size, shape, stability, and grip. Awkward or shifting loads increase injury risk even at moderate weights. Consider whether mechanical aids such as trolleys, hoists, or conveyors could eliminate or reduce manual handling.',
      'Review the environment: floor conditions, lighting, temperature, space constraints, and changes in level such as stairs or ramps. A technically correct lift technique can fail in a cluttered or poorly lit workspace.',
      'Assess individual capability. Age, fitness, existing injuries, pregnancy, and experience all affect what a worker can safely handle. Do not assume one generic weight limit applies to every employee.',
      'Record your findings in a format that can be reviewed and updated when tasks, equipment, or staffing change. Link assessment outcomes to controls: engineering measures first, then organisational changes, then training. Manual handling training gives employees the skills to apply safe technique within the constraints you have assessed.',
      'If you need HSA-aligned manual handling training for your team after completing or updating assessments, Collier Training Solutions delivers half-day courses on-site nationwide or at our Dunshaughlin, Co. Meath facility.',
    ],
  },
  {
    slug: 'why-manual-handling-certificates-expire',
    title: 'Why Manual Handling Certificates Expire and When to Renew',
    excerpt:
      "A three-year certificate validity is standard practice in Ireland, but what's the rationale and what triggers early renewal? We explain the compliance logic and how to manage renewal efficiently across a large workforce.",
    metaDescription:
      'Why manual handling certificates in Ireland are valid for 3 years, when to book a refresher course, and how employers should manage renewal across their workforce.',
    date: '2024-10-08',
    readTime: '5 min read',
    category: 'Certification',
    body: [
      'Manual handling certificates issued after successful completion of an HSA-aligned course are typically valid for three years in Ireland. This is industry practice rather than a fixed statutory expiry date in legislation — but employers are required to ensure training remains adequate and appropriate to the work, which effectively means keeping skills current.',
      'Techniques fade without practice. Employees who rarely perform manual handling tasks may revert to unsafe habits. Conversely, workers whose roles change — new equipment, different load types, or a move to a more physically demanding area — may need updated training before their certificate expires.',
      'Early renewal is appropriate after a manual handling injury, a long absence from work, a significant workplace change, or the introduction of new handling aids such as hoists or slide sheets. In healthcare settings, patient handling equipment changes often trigger the need for refresher training.',
      'A refresher course is shorter than the initial full programme. It revises core technique, covers any legislative updates, and includes supervised practical work. It produces a new certificate and refreshes your training records for HSA inspections and insurance purposes.',
      'For employers managing large teams, maintain a training register with completion dates and set reminders at least three months before expiry. Scheduling refreshers in batches by department reduces operational disruption.',
      'Collier Training Solutions offers manual handling refresher training nationwide. Contact us to arrange renewal sessions for employees whose certificates are approaching expiry.',
    ],
  },
  {
    slug: 'on-site-vs-facility-training',
    title: 'On-Site vs. Facility Training: Which Is Right for Your Business?',
    excerpt:
      'Both delivery options produce the same certificate and meet the same legal standard. The choice depends on your team size, location, operational constraints, and the nature of your manual handling tasks. Here is how to decide.',
    metaDescription:
      'Compare on-site and facility-based manual handling training in Ireland. Same HSA-compliant certificate — learn which delivery option suits your team size, location and operations.',
    date: '2024-09-20',
    readTime: '4 min read',
    category: 'Training',
    body: [
      'Irish employers often ask whether manual handling training should be delivered at their premises or at an external facility. Both options meet the same legal standard under the General Application Regulations 2007 and produce the same certificate on successful completion. The right choice depends on practical factors, not compliance differences.',
      'On-site delivery is the most popular option for groups of six or more. Instructors travel to your workplace anywhere in Ireland, reducing travel time and disruption for staff. The practical component can use your actual equipment, load types, and workspace — making technique immediately relevant to daily tasks.',
      'On-site training works well for warehouses, construction sites, healthcare facilities, manufacturing plants, and retail backrooms where context-specific practice matters. It also suits shift-based operations where scheduling consecutive sessions on the same day maintains coverage.',
      'Facility-based training at our Dunshaughlin, Co. Meath location suits smaller teams, sole traders, or businesses without a suitable on-site training space. The facility is equipped for supervised practical exercises and is accessible from Dublin, Navan, Meath, and the wider east Leinster region via the M3.',
      'Consider group size. Sessions typically run for 6–16 participants to allow individual attention during practical assessment. Larger organisations may book back-to-back on-site sessions. Smaller groups may find facility attendance more cost-effective than on-site mobilisation.',
      'Whichever option you choose, ensure the provider delivers HSA-aligned content with both theory and practical assessment. Collier Training Solutions offers both on-site nationwide delivery and facility sessions from Dunshaughlin. Contact us to discuss your team size, location, and schedule.',
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

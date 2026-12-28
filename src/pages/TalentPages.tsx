import { useMemo, useState } from 'react';
import { CTATile, PageHero, SiteNav } from '../components/Layout';
import { ArcSelect, FaqList } from '../components/Interactive';
import { ArrowLeft, ArrowRight, CheckIcon } from '../components/Icons';

export interface JobRole {
  slug: string;
  title: string;
  department: string;
  type: string;
  location: string;
  experience: string;
  about: string;
  responsibilities: string[];
  qualifications: string[];
}

export const OPEN_ROLES: JobRole[] = [
  {
    slug: 'sap-datasphere-consultant',
    title: 'SAP Datasphere Consultant',
    department: 'SAP Data & Analytics',
    type: 'Full-time',
    location: 'Hyderabad (Hybrid)',
    experience: '4+ years',
    about: 'Design and build SAP Datasphere models, spaces and data products connected to SAP S/4HANA, SAP BW and cloud platforms.',
    responsibilities: [
      'Design semantic and analytical models, spaces and replication flows in SAP Datasphere',
      'Support phased SAP BW / BW/4HANA modernization and SAP Business Data Cloud integration',
      'Collaborate with SAP Analytics Cloud and BI teams on governed reporting models',
      'Document architecture decisions, data lineage and handover runbooks',
    ],
    qualifications: [
      '4+ years of hands-on SAP BW, SAP BW/4HANA or SAP Datasphere experience',
      'Strong SQL and data modeling fundamentals across SAP S/4HANA sources',
      'Experience integrating SAP data with Azure or Databricks is a plus',
    ],
  },
  {
    slug: 'sap-analytics-cloud-planning-consultant',
    title: 'SAP Analytics Cloud Planning Consultant',
    department: 'SAP Data & Analytics',
    type: 'Full-time',
    location: 'Hyderabad (Hybrid)',
    experience: '3+ years',
    about: 'Build financial and operational planning models, stories and Excel add-in templates in SAP Analytics Cloud.',
    responsibilities: [
      'Design planning data models, data actions, allocations and version management in SAC',
      'Build executive stories, dashboards and Microsoft Excel add-in planning templates',
      'Integrate actuals and master data from SAP Datasphere and S/4HANA',
      'Lead user testing, training and adoption with finance and operations teams',
    ],
    qualifications: [
      '3+ years implementing SAP Analytics Cloud (SAC) planning and BI stories',
      'Understanding of budgeting, forecasting and financial consolidation workflows',
      'Experience with SAP Datasphere or SAP BPC is advantageous',
    ],
  },
  {
    slug: 'databricks-data-engineer',
    title: 'Databricks Data Engineer',
    department: 'Data Engineering & Cloud',
    type: 'Full-time',
    location: 'Hyderabad (Hybrid)',
    experience: '3+ years',
    about: 'Build reliable, governed lakehouse pipelines on Databricks for analytics and AI.',
    responsibilities: [
      'Build ingestion and transformation pipelines with Lakeflow and Databricks jobs',
      'Design layered Delta Lake data models',
      'Set up Unity Catalog access and lineage',
      'Add data tests, monitoring and alerting, and tune performance and cost',
    ],
    qualifications: [
      '3 or more years in data engineering with hands-on Databricks, PySpark and SQL',
      'Experience with a cloud platform (Azure preferred)',
      'SAP data experience is a plus',
    ],
  },
  {
    slug: 'azure-data-engineer',
    title: 'Azure Data Engineer',
    department: 'Data Engineering & Cloud',
    type: 'Contract',
    location: 'Remote (India)',
    experience: '3+ years',
    about: 'Design and operate scalable Azure Data Factory, Data Lake Storage, Azure SQL and Fabric pipelines.',
    responsibilities: [
      'Build incremental ingestion and orchestration workflows in Azure Data Factory and Synapse/Fabric',
      'Implement bronze/silver/gold storage layers in ADLS Gen2 with automated quality checks',
      'Configure role-based access, Purview governance and Azure Monitor alerting',
      'Collaborate directly with client engineering and BI teams across time zones',
    ],
    qualifications: [
      '3+ years building production data platforms on Microsoft Azure',
      'Strong SQL, Python/PySpark and CI/CD pipeline skills',
      'Experience with Microsoft Fabric or Azure Databricks is a plus',
    ],
  },
  {
    slug: 'power-bi-developer',
    title: 'Power BI Developer',
    department: 'Analytics & BI',
    type: 'Full-time',
    location: 'Hyderabad (Onsite)',
    experience: '3+ years',
    about: 'Build fast, consistent Power BI semantic models, DAX measures and executive dashboards ready for Copilot.',
    responsibilities: [
      'Design star-schema semantic models and reusable DAX calculation groups',
      'Build executive and operational dashboards grounded in shared metric definitions',
      'Optimize dataset refresh performance, DirectLake/import storage and row-level security',
      'Prepare semantic models and synonyms for Power BI Copilot and Microsoft Fabric',
    ],
    qualifications: [
      '3+ years in Power BI semantic modeling, DAX and Power Query',
      'Strong SQL skills and experience with cloud data warehouses or Microsoft Fabric',
      'Track record of consolidating fragmented reports into governed models',
    ],
  },
  {
    slug: 'ai-engineer-assistants-and-agents',
    title: 'AI Engineer, Assistants and Agents',
    department: 'AI & Agents',
    type: 'Full-time',
    location: 'Hyderabad (Hybrid)',
    experience: '3+ years',
    about: 'Design, build and evaluate AI assistants and multi-step agents grounded in governed enterprise data.',
    responsibilities: [
      'Build RAG assistants and tool-using agents using Microsoft Foundry, Databricks or SAP Joule',
      'Implement evaluation suites for accuracy, latency, cost and safety guardrails',
      'Enforce least-privilege access, human-in-the-loop approvals and audit logging',
      'Connect agents across platforms using open standards such as MCP and A2A',
    ],
    qualifications: [
      '3+ years in Python engineering, applied ML or LLM application development',
      'Experience with vector search, structured tool calling and automated evaluation',
      'Familiarity with Azure OpenAI, Databricks Mosaic AI or enterprise data governance',
    ],
  },
  {
    slug: 'graduate-trainee-data-analytics',
    title: 'Graduate Trainee, Data & Analytics',
    department: 'Graduate Programme',
    type: 'Trainee',
    location: 'Hyderabad (Onsite)',
    experience: '0–1 years',
    about: 'Launch your career in data engineering, BI and cloud platforms with structured mentoring from senior consultants.',
    responsibilities: [
      'Complete structured training across SQL, Python, cloud data platforms and BI tools',
      'Shadow senior engineers on live data pipeline, testing and reporting workstreams',
      'Contribute to automated data quality checks, documentation and test suites',
      'Earn industry certifications across Databricks, Microsoft Azure/Fabric or SAP',
    ],
    qualifications: [
      'Bachelor’s or Master’s degree in Computer Science, Engineering, Mathematics or related field',
      'Solid foundation in SQL, programming logic and problem-solving',
      'Curiosity, clear communication and willingness to learn production engineering habits',
    ],
  },
];

export function ResourceManagementPage() {
  const scrollToRoles = () => {
    document.getElementById('roles-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageHero
        currentRoute="resource-management"
        tag={{ label: 'Resource Management', variant: 'service' }}
        title="The right data and AI people, when your project needs them."
        lead="We provide experienced data engineers, analytics and BI developers, AI specialists and enterprise platform consultants to enterprises and consulting firms, as contract consultants, dedicated teams or contract-to-hire. Every profile is screened by our senior people before you see it."
        actions={
          <>
            <a className="btn btn-accent" href="#contact-talent">
              Share your requirement <ArrowRight />
            </a>
            <button type="button" className="btn btn-ghost" onClick={scrollToRoles}>
              See roles we provide
            </button>
          </>
        }
      />

      <section className="section bg-cream">
        <div className="container section-stack">
          <div className="sec-head">
            <h2 className="h2">Sound familiar?</h2>
          </div>
          <div className="problems-grid">
            {[
              'A project is approved, but you cannot find the right data, analytics or AI skills in time.',
              'Agencies send CVs that do not match the brief.',
              'Your bench is fully booked and a new client program is about to start.',
              'Contractors join, but nobody checks whether they are delivering.',
              'You want to hire permanently, but need to see the fit first.',
            ].map((item) => (
              <div key={item} className="problem">
                <span className="icon-chip alert-chip">
                  <CheckIcon size={16} />
                </span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container section-stack">
          <div className="sec-head">
            <h2 className="h2">Engagement models</h2>
            <p className="lead">Four flexible models. Mix them as your needs change.</p>
          </div>
          <div className="table-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>What it is</th>
                  <th>Best for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Contract staffing</th>
                  <td>Skilled consultants who join your team for a defined period, on time and materials.</td>
                  <td>Short-term gaps, peak workloads and specialist skills.</td>
                </tr>
                <tr>
                  <th>Dedicated team</th>
                  <td>A team set up for you with the right mix of data, analytics, AI and project roles, working as an extension of your organization.</td>
                  <td>Long programs and offshore delivery.</td>
                </tr>
                <tr>
                  <th>Contract-to-hire</th>
                  <td>Start with a contract and move the consultant to your payroll later, so you can be sure of the fit first.</td>
                  <td>Building a permanent team with less risk.</td>
                </tr>
                <tr>
                  <th>Managed project team</th>
                  <td>We put together and manage a team to deliver an agreed scope, with clear milestones and one point of contact.</td>
                  <td>Defined projects with clear outcomes.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="roles-section" className="section bg-cream">
        <div className="container section-stack">
          <div className="section-head-row">
            <div className="section-head-copy">
              <h2 className="h2">Roles we provide</h2>
              <p className="lead">From individual specialists to complete project teams.</p>
            </div>
            <a className="btn btn-accent" href="#contact-talent">
              Request profiles <ArrowRight />
            </a>
          </div>
          <div className="table-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th>Group</th>
                  <th>Roles</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Data Engineering &amp; Cloud</th>
                  <td>Data engineers, Databricks engineers, Azure data engineers, Microsoft Fabric, Data integration, SQL developers</td>
                </tr>
                <tr>
                  <th>Analytics &amp; BI</th>
                  <td>Power BI developers, Semantic modelers, Dashboard developers, Planning specialists, Report migration</td>
                </tr>
                <tr>
                  <th>AI &amp; Machine Learning</th>
                  <td>ML engineers, AI assistant builders, Agent developers, Evaluation and guardrails</td>
                </tr>
                <tr>
                  <th>Data Strategy &amp; Governance</th>
                  <td>Data architects, Data governance leads, Data quality analysts, Platform administrators</td>
                </tr>
                <tr>
                  <th>Enterprise Platforms</th>
                  <td>SAP Datasphere, SAP Analytics Cloud, SAP BW modernization, SAP integration, Other ERP data sources</td>
                </tr>
                <tr>
                  <th>Project &amp; Quality</th>
                  <td>Project managers, Business analysts, Solution architects, Test leads, Training and change</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section bg-espresso">
        <div className="container section-stack">
          <div className="sec-head">
            <h2 className="h2">How it works</h2>
            <p className="lead">Six steps from requirement to a specialist at work.</p>
          </div>
          <ol className="steps on-dark">
            {[
              { title: 'Share your requirement.', desc: 'Tell us the role, skills, duration, location and budget.' },
              { title: 'Shortlist.', desc: 'We screen and share consultants who match, with clear summaries.' },
              { title: 'Interview.', desc: 'You meet the shortlisted consultants and choose.' },
              { title: 'Onboard.', desc: 'We handle paperwork, background checks and onboarding.' },
              { title: 'Stay in touch.', desc: 'Regular check-ins on progress, fit and what you need next.' },
              { title: 'Scale up or down.', desc: 'Add or release people as your project changes.' },
            ].map((s, idx) => (
              <li key={s.title}>
                <span className="step-num">{idx + 1}</span>
                <div>
                  <strong>{s.title}</strong> {s.desc}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container section-stack">
          <div className="sec-head">
            <h2 className="h2">Offshore, onsite or both</h2>
          </div>
          <div className="table-wrap">
            <table className="cmp">
              <thead>
                <tr>
                  <th>Option</th>
                  <th>What it means</th>
                  <th>Best for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Offshore (from Hyderabad, India)</th>
                  <td>Consultants working from our Hyderabad office, aligned to your working hours.</td>
                  <td>Cost-effective delivery and long programs.</td>
                </tr>
                <tr>
                  <th>Onsite (at your location)</th>
                  <td>Consultants who work at your office or your client’s site, wherever the project is.</td>
                  <td>Work that needs people in the room.</td>
                </tr>
                <tr>
                  <th>Hybrid (a mix of both)</th>
                  <td>Onsite leads with an offshore team behind them, balancing cost, speed and collaboration.</td>
                  <td>Most larger programs.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container split">
          <div>
            <h2 className="h2">What you can expect from us</h2>
            <ul className="checklist">
              <li>Technical screening by our senior engineers and consultants</li>
              <li>One named contact who knows your account</li>
              <li>Replacement support if the fit is not right, as agreed in your contract</li>
              <li>Background checks, NDAs and paperwork handled</li>
            </ul>
          </div>
          <div>
            <h2 className="h2">What you get</h2>
            <ol className="steps">
              {[
                'Shortlisted profiles with skill summaries',
                'Interview scheduling and feedback',
                'Onboarding and compliance paperwork',
                'Regular check-ins and status notes',
                'Replacement or extension as needed',
              ].map((d, i) => (
                <li key={d}>
                  <span className="step-num">{i + 1}</span>
                  <div>
                    <strong>{d}</strong>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container split">
          <div>
            <h2 className="h2">What changes for your business</h2>
            <p className="lead">
              You get the right people on your project faster, with less time spent screening and chasing, and a partner who stays involved after the start date.
            </p>
          </div>
          <div className="card">
            <h3>What this can look like</h3>
            <span className="ex-label">Illustrative scenario, not a client project.</span>
            <p>
              A consulting firm needs a Databricks engineer and two Power BI developers for a client program starting in three weeks. Tashika Tek shares screened profiles, the firm interviews and selects, and the consultants join under the firm’s project lead with regular check-ins from us.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container section-stack">
          <div className="section-head-row">
            <div className="section-head-copy">
              <h2 className="h2">FAQs</h2>
              <p className="lead">
                Something else on your mind? <a className="text-link" href="#contact-talent">Ask us directly</a>.
              </p>
            </div>
          </div>
          <FaqList
            items={[
              {
                q: 'How quickly can you share profiles?',
                a: 'It depends on the role and how specialised it is. We confirm a timeline when we receive your requirement and keep you updated until the position is filled.',
              },
              {
                q: 'Can your consultants work in US time zones?',
                a: 'Yes. Our consultants can align with US, UK, European and Middle East working hours, and onsite support can be arranged where the project needs it.',
              },
              {
                q: 'Do you offer contract-to-hire?',
                a: 'Yes. You can start with a contract and move the consultant to your payroll later, on terms agreed up front.',
              },
              {
                q: 'What if a consultant is not the right fit?',
                a: 'Tell us early. We will work with you to fix the issue or provide a replacement, as agreed in your contract.',
              },
              {
                q: 'Can you provide a full project team?',
                a: 'Yes. We can put together a dedicated team with data engineering, analytics, AI and project roles, managed by us or by you.',
              },
            ]}
          />
        </div>
      </section>

      <CTATile
        heading="Tell us who you need."
        body="Share the role, skills and timeline, and we will come back with matching profiles and next steps."
        buttonLabel="Share your requirement"
        buttonHref="#contact-talent"
      />
    </>
  );
}

export function CareersPage() {
  const [deptFilter, setDeptFilter] = useState('All departments');
  const [typeFilter, setTypeFilter] = useState('All job types');
  const [locFilter, setLocFilter] = useState('All locations');

  const departments = useMemo(
    () => ['All departments', ...Array.from(new Set(OPEN_ROLES.map((r) => r.department)))],
    [],
  );
  const jobTypes = useMemo(
    () => ['All job types', ...Array.from(new Set(OPEN_ROLES.map((r) => r.type)))],
    [],
  );
  const locations = useMemo(
    () => ['All locations', ...Array.from(new Set(OPEN_ROLES.map((r) => r.location)))],
    [],
  );

  const filteredRoles = useMemo(
    () =>
      OPEN_ROLES.filter(
        (r) =>
          (deptFilter === 'All departments' || r.department === deptFilter) &&
          (typeFilter === 'All job types' || r.type === typeFilter) &&
          (locFilter === 'All locations' || r.location === locFilter),
      ),
    [deptFilter, typeFilter, locFilter],
  );

  const groupedRoles = useMemo(() => {
    const groups = new Map<string, JobRole[]>();
    filteredRoles.forEach((r) => {
      const list = groups.get(r.department) || [];
      list.push(r);
      groups.set(r.department, list);
    });
    return Array.from(groups.entries());
  }, [filteredRoles]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageHero
        currentRoute="careers"
        tag={{ label: 'Careers', variant: 'service' }}
        title="Build your data and AI career with us."
        lead="Join a growing team of data engineering, analytics, AI and enterprise platform specialists working on real projects for clients around the world."
        actions={
          <>
            <button type="button" className="btn btn-accent" onClick={() => scrollTo('open-roles')}>
              View open roles <ArrowRight />
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => scrollTo('why-join')}>
              Life at Tashika Tek
            </button>
          </>
        }
      />

      <section id="why-join" className="section bg-cream">
        <div className="container section-stack">
          <div className="sec-head">
            <h2 className="h2">Why build your career here</h2>
          </div>
          <div className="grid grid-2">
            {[
              { title: 'Learn every day.', desc: 'Structured training, certification support and mentoring from senior consultants.' },
              { title: 'Real projects.', desc: 'Work on live SAP, data and AI projects for clients in India and abroad.' },
              { title: 'Global exposure.', desc: 'Work with clients and partners in different countries and time zones.' },
              { title: 'People first.', desc: 'Flexible work, fair reviews and a team that supports each other.' },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="open-roles" className="section bg-sand">
        <div className="container section-stack">
          <div className="sec-head">
            <p className="eyebrow">Open roles</p>
            <h2 className="h2">Jobs at Tashika Tek</h2>
          </div>

          <div className="careers-filters">
            <ArcSelect
              label="Department"
              name="department"
              value={deptFilter}
              onValueChange={setDeptFilter}
              options={departments}
            />
            <ArcSelect
              label="Job type"
              name="jobType"
              value={typeFilter}
              onValueChange={setTypeFilter}
              options={jobTypes}
            />
            <ArcSelect
              label="Location"
              name="location"
              value={locFilter}
              onValueChange={setLocFilter}
              options={locations}
            />
          </div>

          {groupedRoles.length === 0 ? (
            <div className="card">
              <p>No roles match these filters right now.</p>
            </div>
          ) : (
            <div className="careers-groups">
              {groupedRoles.map(([dept, roles]) => (
                <div key={dept} className="careers-group">
                  <h3 className="careers-group-title">{dept}</h3>
                  <div className="careers-list">
                    {roles.map((role) => (
                      <div key={role.slug} className="career-row">
                        <div className="career-row-main">
                          <strong>{role.title}</strong>
                          <div className="career-row-meta">
                            <span>{role.location}</span>
                            <span aria-hidden="true">·</span>
                            <span>{role.type}</span>
                          </div>
                        </div>
                        <a className="btn btn-accent" href={`#careers/${role.slug}`}>
                          Apply now <ArrowRight />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="lead">
            Don’t see the right role? Send your resume to{' '}
            <a className="text-link" href="mailto:careers@tashikatek.com">
              careers@tashikatek.com
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="card">
            <p className="eyebrow">Fraud warning</p>
            <h2 className="h2">Beware of recruitment fraud</h2>
            <p className="lead">
              Tashika Tek never asks for money at any stage of hiring. All official communication comes from an @tashikatek.com email address. If you receive a suspicious offer, please report it to{' '}
              <a className="text-link" href="mailto:careers@tashikatek.com">
                careers@tashikatek.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <CTATile
        heading="Ready to grow with us?"
        body="Explore open roles or send a general application. We review every application."
        buttonLabel="Apply or send your resume"
        buttonHref="#contact-talent"
      />
    </>
  );
}

export function JobDetailPage({ slug }: { slug: string }) {
  const role = OPEN_ROLES.find((r) => r.slug === slug) || OPEN_ROLES[0];

  return (
    <>
      <header className="hero2" data-hero="careers">
        <SiteNav currentRoute="careers" />
        <div className="container hero2-inner">
          <div className="hero2-text">
            <a className="btn btn-ghost" href="#careers">
              <ArrowLeft size={16} /> Back to jobs
            </a>
            <h1>{role.title}</h1>
            <ul className="chips">
              <li>{role.department}</li>
              <li>{role.location}</li>
              <li>{role.type}</li>
              <li>{role.experience}</li>
            </ul>
          </div>
        </div>
      </header>

      <section className="section bg-cream">
        <div className="container job-detail-grid">
          <div className="job-detail-main section-stack">
            <div>
              <h2 className="h2">About the role</h2>
              <p className="lead">{role.about}</p>
            </div>

            <div>
              <h2 className="h2">Key responsibilities</h2>
              <ul className="checklist">
                {role.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="h2">Qualifications &amp; requirements</h2>
              <ul className="checklist">
                {role.qualifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="h2">Benefits</h2>
              <ul className="checklist">
                <li>Competitive salary</li>
                <li>Health insurance</li>
                <li>Training and certification support</li>
                <li>Hybrid working where the role allows</li>
                <li>Clear growth path</li>
              </ul>
            </div>

            <div>
              <h2 className="h2">About the company</h2>
              <p className="lead">
                Tashika Tek Software Solutions is a data, analytics and AI consulting company based in Hyderabad, working with clients and partners around the world.
              </p>
            </div>
          </div>

          <aside className="job-detail-sidebar">
            <div className="card">
              <h3>{role.title}</h3>
              <ul className="job-meta-list">
                <li>
                  <span>Department</span>
                  <strong>{role.department}</strong>
                </li>
                <li>
                  <span>Location</span>
                  <strong>{role.location}</strong>
                </li>
                <li>
                  <span>Job type</span>
                  <strong>{role.type}</strong>
                </li>
                <li>
                  <span>Experience</span>
                  <strong>{role.experience}</strong>
                </li>
              </ul>
              <a className="btn btn-accent" href="#contact-talent">
                Apply now <ArrowRight />
              </a>
              <p className="small-print">
                Questions about this role? Email{' '}
                <a className="text-link" href="mailto:careers@tashikatek.com">
                  careers@tashikatek.com
                </a>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <CTATile
        heading="Think you’re a fit?"
        body="Apply now and our team will get back to you."
        buttonLabel="Apply now"
        buttonHref="#contact-talent"
      />
    </>
  );
}

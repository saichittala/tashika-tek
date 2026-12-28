import { Suspense, lazy, useEffect, useState } from 'react';
import { SiteFooter } from './components/Layout';
import { PageSkeleton } from './components/Skeleton';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.LegalPage })));
const NotFoundPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.NotFoundPage })));
const PartnerPage = lazy(() => import('./pages/OverviewPages').then((m) => ({ default: m.PartnerPage })));
const ServicesOverviewPage = lazy(() =>
  import('./pages/OverviewPages').then((m) => ({ default: m.ServicesOverviewPage })),
);

const AiMachineLearningPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.AiMachineLearningPage })),
);
const AnalyticsBiPlanningPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.AnalyticsBiPlanningPage })),
);
const DataAiDeliveryPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataAiDeliveryPage })),
);
const DataEngineeringIntegrationPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataEngineeringIntegrationPage })),
);
const DataGovernanceSupportPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataGovernanceSupportPage })),
);
const DataPlatformsModernizationPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataPlatformsModernizationPage })),
);
const DataStrategyArchitecturePage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.DataStrategyArchitecturePage })),
);
const TechDebtReductionPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.TechDebtReductionPage })),
);

const AiAgentsPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.AiAgentsPage })));
const AzureServicesPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.AzureServicesPage })));
const DatabricksPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.DatabricksPage })));
const DataAnalyticsPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.DataAnalyticsPage })));
const SapProgramsPage = lazy(() => import('./pages/TechnologyPages').then((m) => ({ default: m.SapProgramsPage })));
const TechnologyOverviewPage = lazy(() =>
  import('./pages/TechnologyPages').then((m) => ({ default: m.TechnologyOverviewPage })),
);
const ResourceManagementPage = lazy(() =>
  import('./pages/TalentPages').then((m) => ({ default: m.ResourceManagementPage })),
);
const CareersPage = lazy(() => import('./pages/TalentPages').then((m) => ({ default: m.CareersPage })));
const JobDetailPage = lazy(() => import('./pages/TalentPages').then((m) => ({ default: m.JobDetailPage })));

interface PageMeta {
  title: string;
  description: string;
}

const DEFAULT_DESCRIPTION =
  'Experienced data consultants and engineers in Hyderabad who design, build and support data platforms, reporting and AI for clients and partners worldwide.';

const PAGE_META: Record<string, PageMeta> = {
  home: {
    title: 'Data, Analytics & AI Consulting | Tashika Tek',
    description: DEFAULT_DESCRIPTION,
  },
  about: {
    title: 'About Us | Tashika Tek',
    description:
      'Experienced data and AI professionals working as one team, delivering from Hyderabad for clients across time zones.',
  },
  services: {
    title: 'Data, Analytics & AI Services | Tashika Tek',
    description:
      'Delivery, tech debt reduction, strategy, engineering, platforms, analytics, AI and governance services across the data lifecycle.',
  },
  'data-ai-delivery': {
    title: 'Data & AI Project Delivery | Tashika Tek',
    description:
      'End-to-end delivery of data and AI projects, from first assessment to production, by one accountable team.',
  },
  'tech-debt-reduction': {
    title: 'Data Tech Debt Reduction | Tashika Tek',
    description:
      'Find and fix duplicate pipelines, unused reports and legacy logic that make data environments slow and costly.',
  },
  'data-strategy-architecture': {
    title: 'Data Strategy & Architecture | Tashika Tek',
    description:
      'Assessments, target architecture and prioritized roadmaps that connect data investment to business priorities.',
  },
  'data-engineering-integration': {
    title: 'Data Engineering & Integration | Tashika Tek',
    description:
      'Reliable pipelines, integrations and orchestration that connect your systems and cut manual work.',
  },
  'data-platforms-cloud-modernization': {
    title: 'Data Platforms & Cloud Migration | Tashika Tek',
    description:
      'Design, build and migration of data warehouses, lakes and lakehouse platforms, without disrupting reporting.',
  },
  'analytics-bi-planning': {
    title: 'Analytics, BI & Planning | Tashika Tek',
    description:
      'Dashboards, semantic models and planning solutions built on shared definitions people trust.',
  },
  'ai-machine-learning': {
    title: 'AI & Machine Learning Services | Tashika Tek',
    description:
      'AI readiness, use-case prioritization and production machine learning on trustworthy data.',
  },
  'data-governance-quality-support': {
    title: 'Data Governance & Quality | Tashika Tek',
    description:
      'Practical governance, data quality, performance tuning and ongoing support for your data platform.',
  },
  technology: {
    title: 'Data & AI Technology | Tashika Tek',
    description:
      'SAP, Databricks, Microsoft Azure, Power BI, Microsoft Fabric, and AI assistants and agents.',
  },
  'sap-programs': {
    title: 'SAP Datasphere, BDC & Joule | Tashika Tek',
    description:
      'SAP Business Data Cloud, SAP Datasphere, SAP Analytics Cloud, BW modernization and Joule, connected to the rest of your data.',
  },
  databricks: {
    title: 'Databricks Lakehouse & Genie | Tashika Tek',
    description:
      'Lakehouse architecture, pipelines, Unity Catalog governance, AI/BI dashboards and Genie on Databricks.',
  },
  'azure-services': {
    title: 'Azure Data & AI Services | Tashika Tek',
    description:
      'Data integration, storage, analytics and AI on Microsoft Azure, including Microsoft Foundry.',
  },
  'data-analytics': {
    title: 'Power BI & Microsoft Fabric | Tashika Tek',
    description:
      'Power BI and Microsoft Fabric reporting and semantic models, ready for Copilot.',
  },
  'ai-agents': {
    title: 'AI Assistants & Agents | Tashika Tek',
    description:
      'Design, build and govern AI assistants and agents across SAP, Databricks and Microsoft.',
  },
  'resource-management': {
    title: 'Data & AI Talent & Teams | Tashika Tek',
    description:
      'Data engineers, analytics developers, AI specialists and platform consultants on contract, as dedicated teams or contract-to-hire.',
  },
  partner: {
    title: 'Delivery Partner for Consulting Firms | Tashika Tek',
    description:
      'Defined-scope delivery or embedded data and AI specialists for consultancies and systems integrators.',
  },
  careers: {
    title: 'Careers | Tashika Tek',
    description:
      'Build your data and AI career in Hyderabad. See open roles in data engineering, analytics, AI and enterprise platforms.',
  },
  contact: {
    title: 'Contact Us | Tashika Tek',
    description:
      'Tell us about your project, partnership or resource need. We’ll reply with next steps.',
  },
  'contact-partner': {
    title: 'Partner Contact | Tashika Tek',
    description:
      'Discuss a consulting or delivery partnership opportunity with Tashika Tek.',
  },
  'contact-talent': {
    title: 'Share Your Requirement | Tashika Tek',
    description:
      'Share the data, analytics or AI roles you need and we will come back with matching profiles and next steps.',
  },
  legal: {
    title: 'Privacy Policy and Terms of Use | Tashika Tek',
    description: 'Privacy Policy and Terms of Use for Tashika Tek Software Solutions.',
  },
  'privacy-policy': {
    title: 'Privacy Policy | Tashika Tek',
    description: 'Privacy Policy for Tashika Tek Software Solutions.',
  },
  'terms-of-use': {
    title: 'Terms of Use | Tashika Tek',
    description: 'Terms of Use for Tashika Tek Software Solutions.',
  },
};

function getRouteFromHash(): string {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (raw === 'sap-data-analytics' || raw === '/services/sap-data-analytics') {
    return 'sap-programs';
  }
  return raw || 'home';
}

export default function App() {
  const [route, setRoute] = useState<string>(getRouteFromHash);

  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, '').trim();
    if (raw === 'sap-data-analytics' || raw === '/services/sap-data-analytics') {
      window.location.replace('#sap-programs');
    }
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[route] || {
      title: 'Page not found | Tashika Tek',
      description: DEFAULT_DESCRIPTION,
    };
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [route]);

  useEffect(() => {
    const selector = [
      'main .section-head-row',
      'main .sec-head',
      'main .section-stack > .h2',
      'main .section-stack > .lead',
      'main .way-card',
      'main .service-tile',
      'main .tech-card',
      'main .ai-banner-tile',
      'main .problem',
      'main .how-copy',
      'main .how-visual',
      'main .how-steps li',
      'main .why-bento-card',
      'main .partner-band',
      'main .cta-tile',
      'main .card',
      'main .col-card',
      'main .phase',
      'main .pillar',
      'main .plat-row',
      'main .brief-card',
      'main .next-card',
      'main .faq-item',
      'main .person',
      'main .index-row',
      'main .feature-row',
      'main .scenario-row',
      'main .ill-card',
      'main .big-quote',
      'main .doc-stack .doc',
      'main .promise',
      'main .principle',
      'main .question',
      'main .choice',
      'main .guard',
      'main .wcard',
      'main .vs-col',
      'main .step-panel',
      'main .pain-strip',
      'main .checklist > li',
      'main .photo-box',
      'main .story-text',
      'main .cmp',
      'main .table-wrap',
      'main .form-card',
      'main .direct-topic-card',
      'main .alert-row',
      'main .matrix',
    ].join(', ');

    const mainEl = document.querySelector('main');
    if (!mainEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parentCounts = new WeakMap<Element, number>();

    const observer =
      !reduced && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries, obs) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-revealed');
                  obs.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
          )
        : null;

    let rafId = 0;

    const registerNodes = (resetExisting: boolean) => {
      const nodes = Array.from(mainEl.querySelectorAll<HTMLElement>(selector));
      if (nodes.length === 0) return;

      if (reduced || !observer) {
        nodes.forEach((el) => el.classList.add('is-revealed'));
        return;
      }

      const pending: HTMLElement[] = [];
      nodes.forEach((el) => {
        if (!resetExisting && el.classList.contains('scroll-reveal')) return;
        el.classList.remove('is-revealed');
        el.classList.add('scroll-reveal');
        const parent = el.parentElement;
        if (parent) {
          const idx = parentCounts.get(parent) ?? 0;
          parentCounts.set(parent, idx + 1);
          el.style.setProperty('--reveal-delay', `${(idx % 4) * 65}ms`);
        }
        pending.push(el);
      });

      if (pending.length === 0) return;

      rafId = window.requestAnimationFrame(() => {
        const vh = window.innerHeight || 900;
        pending.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < vh * 0.94) {
            el.classList.add('is-revealed');
          } else {
            observer.observe(el);
          }
        });
      });
    };

    registerNodes(true);

    const mutationObserver = new MutationObserver(() => {
      registerNodes(false);
    });
    mutationObserver.observe(mainEl, { childList: true, subtree: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      mutationObserver.disconnect();
    };
  }, [route]);

  const renderPage = () => {
    if (route.startsWith('careers/')) {
      return <JobDetailPage slug={route.replace(/^careers\//, '')} />;
    }
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesOverviewPage />;
      case 'data-ai-delivery':
        return <DataAiDeliveryPage />;
      case 'tech-debt-reduction':
        return <TechDebtReductionPage />;
      case 'data-strategy-architecture':
        return <DataStrategyArchitecturePage />;
      case 'data-engineering-integration':
        return <DataEngineeringIntegrationPage />;
      case 'data-platforms-cloud-modernization':
        return <DataPlatformsModernizationPage />;
      case 'analytics-bi-planning':
        return <AnalyticsBiPlanningPage />;
      case 'ai-machine-learning':
        return <AiMachineLearningPage />;
      case 'data-governance-quality-support':
        return <DataGovernanceSupportPage />;
      case 'technology':
        return <TechnologyOverviewPage />;
      case 'sap-programs':
        return <SapProgramsPage />;
      case 'databricks':
        return <DatabricksPage />;
      case 'azure-services':
        return <AzureServicesPage />;
      case 'data-analytics':
        return <DataAnalyticsPage />;
      case 'ai-agents':
        return <AiAgentsPage />;
      case 'resource-management':
        return <ResourceManagementPage />;
      case 'partner':
        return <PartnerPage />;
      case 'careers':
        return <CareersPage />;
      case 'contact':
        return <ContactPage />;
      case 'contact-partner':
        return <ContactPage initialMode="partner" />;
      case 'contact-talent':
        return <ContactPage initialMode="talent" />;
      case 'legal':
      case 'privacy-policy':
      case 'terms-of-use':
        return <LegalPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="site">
      <main>
        <Suspense fallback={<PageSkeleton />}>{renderPage()}</Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}

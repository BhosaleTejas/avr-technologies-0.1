import { Database, BrainCircuit, Cloud, Code2, BarChart3, FlaskConical, Landmark, HeartPulse, ShoppingBag, Factory, Zap, Building2, ShieldCheck, MessagesSquare, Layers, Rocket, Users, Compass } from 'lucide-react'

export const company = {
  name: 'AV Research Tech',
  email: 'avr.technologies.connect@gmail.com',
  location: 'Kolhapur, Maharashtra, India', // TODO: confirm
  linkedin: 'https://www.linkedin.com/company/av-research-tech/people/',
  github: 'https://github.com/avresearchtech/AV-Research-Tech/blob/main/README.md',
  calendar: '', // TODO: paste your free Cal.com or Calendly link to show a Book-a-call option
}

export const capabilities = [
  { icon: Database, title: 'Data Engineering', text: 'Reliable pipelines, lakehouses and warehouses that turn raw data into a dependable asset.' },
  { icon: BrainCircuit, title: 'Artificial Intelligence', text: 'Applied machine learning and generative AI built around real business questions.' },
  { icon: Cloud, title: 'Cloud Engineering', text: 'Secure, scalable and cost-aware platforms designed for the cloud from day one.' },
  { icon: Code2, title: 'Software Development', text: 'Maintainable web and backend systems, engineered for the long term.' },
  { icon: BarChart3, title: 'Analytics & Insight', text: 'Clear models and dashboards that help leaders decide with confidence.' },
  { icon: FlaskConical, title: 'Research & Innovation', text: 'Hands-on exploration of emerging technology before it becomes mainstream.' },
]

export const services = [
  { icon: Database, image: '/images/cover-data.svg', title: 'Data Engineering', text: 'We design and build the data foundations that analytics and AI depend on.',
    points: ['Batch and streaming pipelines', 'Lakehouse and warehouse architecture', 'Data quality, lineage and governance', 'Performance and cost tuning'] },
  { icon: BrainCircuit, image: '/images/cover-ai.svg', title: 'Artificial Intelligence', text: 'From first experiment to production, we build AI that solves a defined problem.',
    points: ['Machine learning models', 'Generative AI and LLM applications', 'Intelligent automation', 'Model deployment and monitoring'] },
  { icon: Cloud, image: '/images/cover-cloud.svg', title: 'Cloud Engineering', text: 'Cloud platforms that are secure, resilient and straightforward to operate.',
    points: ['Azure architecture and migration', 'Infrastructure as code', 'CI/CD and DevOps practices', 'Security and cost optimisation'] },
  { icon: Code2, image: '/images/cover-software.svg', title: 'Software Development', text: 'Well-structured applications that grow with your business.',
    points: ['Web applications and portals', 'APIs and backend services', 'System integration', 'Testing and long-term maintenance'] },
]

export const techGroups = [
  { title: 'Languages', items: ['Python', 'SQL', 'JavaScript', 'Scala'] },
  { title: 'Data & Analytics', items: ['Databricks', 'Apache Spark', 'Delta Lake', 'Power BI'] },
  { title: 'Cloud', items: ['Microsoft Azure', 'Azure Data Factory', 'Synapse', 'Terraform'] },
  { title: 'AI & ML', items: ['scikit-learn', 'PyTorch', 'LLM APIs', 'MLflow'] },
  { title: 'Application', items: ['React', 'Node.js', 'Supabase', 'PostgreSQL'] },
  { title: 'Delivery', items: ['Git & GitHub', 'CI/CD', 'Docker', 'Netlify'] },
]

export const approach = [
  { title: 'Discover', text: 'We learn the business, the data and the constraints before proposing anything.' },
  { title: 'Research', text: 'We test options and evidence, so decisions rest on facts rather than trends.' },
  { title: 'Engineer', text: 'We build carefully, with clean architecture, testing and clear documentation.' },
  { title: 'Evolve', text: 'We monitor, learn and improve so the solution stays valuable over time.' },
]

export const research = [
  { title: 'Applied AI & Generative Models', text: 'Evaluating how language models and machine learning can be applied reliably in business settings.' },
  { title: 'Modern Data Infrastructure', text: 'Lakehouse design, real-time processing and efficient large-scale data platforms.' },
  { title: 'Cloud-Native Architecture', text: 'Patterns for resilient, secure and cost-efficient systems on the cloud.' },
  { title: 'Responsible & Explainable AI', text: 'Making models transparent, testable and trustworthy.' },
  { title: 'Intelligent Automation', text: 'Combining data, AI and workflow tools to remove repetitive work.' },
  { title: 'Emerging Technologies', text: 'Tracking and prototyping early-stage technology with practical potential.' },
]

// AV Research Tech is a new company, so this page shows what we are building and researching.
// Edit freely, and replace with real client projects as they happen.
export const projects = [
  { image: '/images/cover-data.svg', status: 'In planning', title: 'Open Lakehouse Starter', category: 'Data Engineering', text: 'A reusable template for Azure and Databricks pipelines with testing and documentation built in from day one.', stack: ['Python', 'Databricks', 'Spark'] },
  { image: '/images/cover-ai.svg', status: 'Research', title: 'Plain-English Data Assistant', category: 'Artificial Intelligence', text: 'Exploring how language models can turn business questions into safe, reviewable SQL.', stack: ['Python', 'LLM APIs', 'SQL'] },
  { image: '/images/cover-cloud.svg', status: 'In planning', title: 'Cloud Cost Watch', category: 'Cloud Engineering', text: 'A lightweight approach to tracking and reducing cloud spend for small teams.', stack: ['Azure', 'Terraform', 'SQL'] },
]

export const assessment = [
  { cat: 'Data collection', q: 'How is your business data collected today?', options: ['Manually, in spreadsheets', 'A mix of tools, partly manual', 'Mostly automatic from our systems', 'Automated pipelines with monitoring'] },
  { cat: 'Data storage', q: 'Where does your data live?', options: ['On individual laptops and files', 'On shared drives', 'In a central database', 'In a cloud warehouse or lakehouse'] },
  { cat: 'Data quality', q: 'How do you handle data quality?', options: ['We do not check it', 'We fix issues when we notice them', 'We run regular manual checks', 'Automated validation and alerts'] },
  { cat: 'Governance', q: 'How clear are data ownership and access rules?', options: ['Unclear', 'Informal understanding', 'Defined roles and owners', 'Formal policies with auditing'] },
  { cat: 'Reporting', q: 'How do people get reports and numbers?', options: ['Someone builds them by hand', 'A few static dashboards', 'Self-service dashboards', 'Trusted, near real-time dashboards'] },
  { cat: 'Analytics skills', q: 'How is analysis done in your organisation?', options: ['Rarely, by gut feel', 'By one or two people', 'A small dedicated team', 'Embedded across teams with shared standards'] },
  { cat: 'AI readiness', q: 'Where are you with AI and machine learning?', options: ['Not using it', 'Exploring ideas', 'Running pilots', 'Models in production'] },
  { cat: 'Cloud & automation', q: 'How much of your platform runs in the cloud?', options: ['None, on-premise only', 'Some workloads', 'Most workloads', 'Cloud-native with automated deployment'] },
]


export const industries = [
  { icon: Landmark, title: 'Financial Services', text: 'Trusted data foundations for reporting, risk analytics and fraud detection.' },
  { icon: HeartPulse, title: 'Healthcare & Life Sciences', text: 'Secure data platforms and analytics that support research and better outcomes.' },
  { icon: ShoppingBag, title: 'Retail & E-commerce', text: 'Customer, demand and inventory insight, from a single reliable view.' },
  { icon: Factory, title: 'Manufacturing', text: 'Sensor and operations data turned into forecasting and quality improvement.' },
  { icon: Zap, title: 'Energy & Utilities', text: 'Scalable time-series platforms for monitoring, planning and efficiency.' },
  { icon: Building2, title: 'Public Sector', text: 'Transparent, well-governed data systems that improve public services.' },
]

export const why = [
  { icon: ShieldCheck, title: 'Engineering first', text: 'Clean architecture, testing and documentation are part of every delivery, never an extra.' },
  { icon: FlaskConical, title: 'Research-backed', text: 'Ongoing research means we recommend what works, not just what is fashionable.' },
  { icon: MessagesSquare, title: 'Clear communication', text: 'Plain language, regular updates and no surprises, from kickoff to handover.' },
  { icon: Layers, title: 'Built to last', text: 'Solutions designed to scale, adapt and stay maintainable as your needs grow.' },
]

export const engagements = [
  { icon: Rocket, title: 'Project delivery', text: 'A defined scope, timeline and outcome for a specific platform, model or application.' },
  { icon: Users, title: 'Dedicated team', text: 'Engineers who work as an extension of your team on a longer-running roadmap.' },
  { icon: Compass, title: 'Advisory & review', text: 'Architecture reviews, technology selection and guidance from experienced engineers.' },
]

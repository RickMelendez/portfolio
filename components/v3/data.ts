// All facts come from the live site and github.com/RickMelendez.
export const LINKS = {
  github: 'https://github.com/RickMelendez',
  linkedin: 'https://www.linkedin.com/in/ricardosanchez01',
  resume: 'https://docs.google.com/document/d/1EeJ0ZIdcICSkOnW_ZwjjMb-sVZNZY25o1ZUs_rtnE6A/edit?usp=sharing',
  email: 'rickmelendez001@gmail.com',
  monitor: 'https://watchly-8x9.pages.dev',
}

export const NAV: [string, string][] = [
  ['areas', 'Work'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['stack', 'Stack'],
  ['contact', 'Contact'],
]

export const STRIP = ['Backend', 'Systems', 'Reliability', 'Testing', 'Cloud']

export const QUICK: [string, string][] = [
  ['Languages', 'TypeScript, Python, C, SQL'],
  ['Cloud', 'AWS Lambda, DynamoDB, CloudWatch'],
  ['Tools', 'Docker, Linux, Nginx, Jest'],
]

export const AREAS = [
  { n: '01', title: 'Backend', text: 'Node.js and TypeScript services on AWS Lambda behind API Gateway. On my own projects I write REST APIs in Flask and Express.' },
  { n: '02', title: 'Systems', text: 'I started with C and data structures at Holberton, and I work comfortably in Linux, Docker and Nginx. HBnB runs on Docker Compose with Nginx in front of Gunicorn.' },
  { n: '03', title: 'Reliability', text: 'Structured logs with Lambda Powertools, timing around HTTP calls and DynamoDB queries, and CloudWatch Logs Insights to find cold-start regressions and timeout spikes.' },
  { n: '04', title: 'Testing', text: 'Jest and ts-mockito suites at 85%+ coverage across the service handlers. A DynamoDB mock of the production endpoints cut the integration-test cycle by about 40%.' },
  { n: '05', title: 'Cloud', text: 'Lambda, API Gateway, DynamoDB and CloudWatch, with CodePipeline quality gates before every deploy. Side projects live on Cloudflare, Vercel and Railway.' },
]

export const STATS = [
  { value: 200, prefix: '<', suffix: 'ms', label: 'p95 latency on the middleware between older banking systems and consumer APIs' },
  { value: 40, prefix: '~', suffix: '%', label: 'shorter integration-test cycle, using a DynamoDB mock' },
  { value: 85, suffix: '%+', label: 'test coverage across the service handlers' },
  { value: 8, suffix: '+', label: 'endpoints with input sanitization for PCI-DSS' },
]

export const EVERTEC_POINTS = [
  'Wrote the middleware that connects older banking systems to consumer-facing APIs: card details, transaction history, balances and payments.',
  'Built a PIN Block service that follows ISO 9564 Format 0 (XOR, then 3DES) for the Change PIN and Validate PIN flows.',
  'Made a DynamoDB-backed mock of the production endpoints, with full product and transaction data, so integration tests run faster.',
  'Set up structured logging with Lambda Powertools: request IDs, plus timing around HTTP calls, cache credential lookups and DynamoDB queries.',
  'Tightened service contracts with TypeScript enums, strict request and response types and regex validation, so no implicit any is left at the boundaries.',
  'Managed release and rollback branches in CodeCommit, reviewed code, and kept CodePipeline quality gates in front of every deploy. Checked endpoints in Dev and QA with Postman.',
]

export const PROJECTS = [
  {
    title: 'Website Monitor', link: LINKS.monitor, linkLabel: 'watchly-8x9.pages.dev',
    text: 'A site that watches other sites: uptime, performance, and a downtime alert when something goes down.',
    points: ['APIs for monitoring jobs, and a UI that updates as checks come in', 'Alerts, logs and charts built with Recharts', 'Runs in Docker and is deployed on Cloudflare'],
    stack: ['React', 'Tailwind CSS', 'Flask', 'SQLite', 'Docker', 'Cloudflare', 'Recharts'],
  },
  {
    title: 'HBnB Evolution', link: LINKS.github, linkLabel: 'github.com/RickMelendez',
    text: 'An Airbnb-style rental app with users, listings, reviews and amenities.',
    points: ['REST APIs for the core domain, with PostgreSQL and SQLAlchemy', 'JWT login and roles, so admins and regular users get different access', 'Docker Compose, with Nginx as the reverse proxy and Gunicorn running the app'],
    stack: ['Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'Docker', 'JWT', 'Nginx', 'Gunicorn'],
  },
]

export const STACK: [string, string[]][] = [
  ['Languages', ['TypeScript', 'Python', 'C', 'SQL', 'HTML', 'CSS']],
  ['Backend', ['Node.js', 'Flask', 'Express', 'REST APIs', 'Axios']],
  ['Cloud and serverless', ['AWS Lambda', 'API Gateway', 'DynamoDB', 'CloudWatch', 'CodePipeline', 'CodeCommit']],
  ['DevOps', ['Docker', 'GitHub Actions', 'Cloudflare', 'Railway', 'Vercel', 'Nginx']],
  ['Databases', ['PostgreSQL', 'MySQL', 'Redis', 'SQLite']],
  ['Testing and tools', ['Jest', 'Vitest', 'Postman', 'ts-mockito', 'Jira', 'Git', 'Linux']],
  ['Security and logging', ['ISO 9564', '3DES', 'PCI-DSS', 'Lambda Powertools', 'Structured logging', 'Latency tracing']],
  ['Frontend', ['React', 'Tailwind CSS', 'ShadCN', 'Recharts', 'Framer Motion']],
]

// All portfolio copy lives here so it can be edited without touching components.

export const profile = {
  name: "Aditya Jadhav",
  role: "Senior Software Engineer · Confluent",
  location: "Austin, TX",
  links: {
    github: "https://github.com/aditya4196",
    linkedin: "https://www.linkedin.com/in/aditya4196/",
    email: "adityajadhavncsu@gmail.com",
  },
};

export type Feature = {
  id: string;
  title: string;
  summary: string;
  points: string[];
  metric?: string;
  tags: string[];
  links: { label: string; href: string }[];
};

// Ordered by product impact. The first TOP_COUNT are shown as large cards.
export const TOP_COUNT = 3;

export const features: Feature[] = [
  {
    id: "statement-pagination",
    title: "Flink Statements UX optimization",
    summary:
      "Redesigned the Flink statements list UI around a custom multi-region, time-ordered pagination algorithm in React.",
    points: [
      "Initial load cut from ~39s to ~3s.",
      "Buffered k-way merge keeps statements newest-first across regions.",
      "Lazy refill fetches only what each region contributed.",
    ],
    metric: "39s → 3s",
    tags: ["Algorithm design", "React", "Performance"],
    links: [
      { label: "Monitor & manage statements docs", href: "https://docs.confluent.io/cloud/current/flink/operate-and-deploy/monitor-statements.html" },
    ],
  },
  {
    id: "networking-e2e",
    title: "Private Networking E2E testing infrastructure",
    summary:
      "Automated the entire private networking test infrastructure with Terraform, agnostic to CSPs — one apply stands up everything a private E2E run needs, one destroy tears it down.",
    points: [
      "Provisions cloud provider and Confluent Cloud resources together, so Flink, Kafka and Schema Registry are reachable only over private networking.",
      "Runs a reverse proxy on a VM inside the network (an EC2 instance on AWS), giving any testing client — manual or automated — a path to the private endpoints.",
      "Maps Confluent Cloud hostnames to the private path with private DNS routing (Route 53 on AWS).",
      "Locks subnets down with security groups that allow only the traffic the tests need.",
      "Cut manual testing effort by 80%.",
    ],
    metric: "−80% manual testing",
    tags: ["Terraform", "AWS · Azure · GCP", "Confluent Cloud"],
    links: [
      { label: "Console with private networking docs", href: "https://docs.confluent.io/cloud/current/networking/ccloud-console-access.html" },
    ],
  },
  {
    id: "materialized-tables",
    title: "Flink Materialized Tables",
    summary:
      "Led the Cloud Console UI for Materialized Tables, turning long-running streaming SQL pipelines into managed assets.",
    points: [
      "Guided lifecycle — create, evolve, suspend, drop — replacing brittle manual workflows.",
      "Evolution tracking and observability, shipped to GA.",
    ],
    tags: ["Cloud Console UI", "Apache Flink", "Streaming SQL"],
    links: [{ label: "Materialized Tables docs", href: "https://docs.confluent.io/cloud/current/flink/concepts/materialized-tables.html" }],
  },
  {
    id: "ccn-routing",
    title: "CCN Routing for Flink",
    summary:
      "Let customers use Flink privately in the Cloud Console UI over their existing Kafka Dedicated network — no new gateway or endpoint to set up.",
    points: ["Serving 50+ enterprise customers.", "Unblocked multi-environment VPC connectivity."],
    metric: "50+ enterprise customers",
    tags: ["Full stack", "Private networking", "AWS", "Azure"],
    links: [
      { label: "Flink private networking docs", href: "https://docs.confluent.io/cloud/current/flink/concepts/flink-private-networking.html" },
      { label: "Enable CCN for Flink", href: "https://docs.confluent.io/cloud/current/flink/operate-and-deploy/private-networking.html" },
    ],
  },
  {
    id: "observability",
    title: "Flink Observability platform",
    summary:
      "Co-built the real-time operational logs UI for Flink with advanced filtering and zero-config setup.",
    points: ["Projected to cut troubleshooting time ~50% and remove third-party monitoring costs."],
    metric: "~50% faster troubleshooting (projected)",
    tags: ["Co-built", "Real-time logs", "Observability"],
    links: [{ label: "Statement logging docs", href: "https://docs.confluent.io/cloud/current/flink/operate-and-deploy/monitor-statements.html#statement-logging" }],
  },
  {
    id: "python-udf",
    title: "Python UDF support in Flink",
    summary: "Led the UI/UX for Python UDFs in Flink SQL.",
    points: [
      "Python ZIPs and Java JARs managed in one flow.",
      "Unified schema visibility across both languages.",
      "Opened Flink to Python developers for AI/ML and IoT use cases.",
    ],
    tags: ["Led UI/UX", "Python", "Java", "Apache Flink"],
    links: [{ label: "User-defined functions docs", href: "https://docs.confluent.io/cloud/current/flink/concepts/user-defined-functions.html" }],
  },
];

export const experience = [
  {
    title: "Senior Software Engineer",
    org: "Confluent",
    points: [
      "Flink in Confluent Cloud: Materialized Tables UI, Python UDFs, and now query plan preview and debugging.",
    ],
  },
  {
    title: "Software Engineer",
    org: "Confluent",
    points: [
      "Flink platform: performance-critical UI, private networking, test infrastructure and observability.",
    ],
  },
  {
    title: "Software Engineer",
    org: "NSF Center for Integrated Pest Management",
    points: [
      "Built a Sampling Design Tool for citrus surveillance, generating optimal risk combinations to analyze HLB disease spread across the US at census, county and state scale.",
      "Async Python jobs running 10,000 simulations per request, with geospatial landscapes pulled on demand from Amazon S3 and RDS.",
      "Migrated 3 large-scale simulation models to AWS via Docker-based CI/CD, cutting manual intervention by 70%.",
    ],
  },
  {
    title: "Software Developer Intern",
    org: "Terra Dotta",
    points: [
      "Full-stack: built an analytics platform helping ~600 universities worldwide track how they support students.",
      "Shipped 3 major visualizations, including global student mobility, with TypeScript and Redis.",
    ],
  },
  {
    title: "Software Engineer",
    org: "TIAA",
    points: [
      "Java and Spring Boot backend services; sped up automation 50% by shipping 2 microservices with Jenkins and Docker.",
      "Event-driven processing of ~10K messages with Kafka, monitored with JMeter.",
      "Cut wait times for other teams by 40% with multi-threading in Spring Integration between two microservices.",
    ],
  },
];

export const skills = {
  Languages: ["TypeScript", "JavaScript", "Java", "Python"],
  Frontend: ["React", "Playwright"],
  Backend: ["Spring Boot", "Redis", "Apache Kafka", "Apache Flink"],
  "Cloud & infra": ["AWS", "Azure", "GCP", "Terraform", "Docker"],
};

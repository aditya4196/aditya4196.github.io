// Short diagram of the Terraform-managed private networking E2E setup:
// Testing client → EC2 reverse proxy (in a security-grouped subnet) → Route 53 DNS
// → private connection → Flink, Kafka and Schema Registry in Confluent Cloud.

export function PrivateNetworkingE2EDiagram() {
  const services = ["Flink", "Kafka", "Schema Registry"];
  return (
    <div className="rounded-2xl border border-line bg-bg/60 p-5">
      <div className="mb-3">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">How it fits together</div>
        <h5 className="text-base font-semibold tracking-tight">One Terraform run, end to end — agnostic to CSPs</h5>
      </div>

      <svg viewBox="0 0 560 300" className="h-auto w-full" role="img" aria-label="Terraform provisions a cloud network on any CSP with a VM reverse proxy, private DNS and security groups, privately connected to Flink, Kafka and Schema Registry in Confluent Cloud; test clients run through the proxy.">
        {/* Terraform band */}
        <rect x="130" y="8" width="420" height="30" rx="8" fill="var(--panel)" stroke="var(--accent-2)" />
        <text x="340" y="27" textAnchor="middle" fontSize="11" fill="var(--accent-2)" fontFamily="var(--font-geist-mono)">
          terraform apply  ·  terraform destroy
        </text>
        {[245, 465].map((x) => (
          <path key={x} d={`M${x} 38 V58`} stroke="var(--accent-2)" strokeDasharray="3 3" />
        ))}

        {/* Testing client */}
        <rect x="8" y="128" width="100" height="48" rx="10" fill="var(--panel)" stroke="var(--line)" />
        <text x="58" y="149" textAnchor="middle" fontSize="11" fill="var(--fg)" fontWeight="600">Test client</text>
        <text x="58" y="165" textAnchor="middle" fontSize="9" fill="var(--muted)">manual or automated</text>

        {/* AWS VPC */}
        <rect x="130" y="58" width="230" height="232" rx="12" fill="var(--panel)" stroke="var(--line)" />
        <text x="144" y="78" fontSize="11" fill="var(--fg)" fontWeight="600">Cloud network</text>
        <text x="356" y="78" textAnchor="end" fontSize="9" fill="var(--muted)">AWS · Azure · GCP</text>

        {/* Security group around the proxy subnet */}
        <rect x="144" y="92" width="150" height="100" rx="10" fill="none" stroke="var(--warn)" strokeOpacity="0.7" strokeDasharray="4 4" />
        <text x="152" y="106" fontSize="9" fill="var(--warn)">security group · subnet</text>
        <rect x="160" y="124" width="118" height="48" rx="8" fill="var(--bg)" stroke="var(--accent)" />
        <text x="219" y="144" textAnchor="middle" fontSize="11" fill="var(--accent)" fontWeight="600">VM</text>
        <text x="219" y="160" textAnchor="middle" fontSize="9" fill="var(--muted)">reverse proxy (e.g. EC2)</text>

        {/* Route 53 */}
        <rect x="160" y="216" width="118" height="44" rx="8" fill="var(--bg)" stroke="var(--line)" />
        <text x="219" y="235" textAnchor="middle" fontSize="11" fill="var(--fg)">Private DNS</text>
        <text x="219" y="250" textAnchor="middle" fontSize="9" fill="var(--muted)">e.g. Route 53</text>
        <path d="M219 172 V216" stroke="var(--muted)" strokeDasharray="3 4" />
        <text x="226" y="198" fontSize="9" fill="var(--muted)">resolve</text>

        {/* Private connection */}
        <rect x="300" y="128" width="56" height="48" rx="8" fill="var(--bg)" stroke="var(--accent-2)" />
        <text x="328" y="149" textAnchor="middle" fontSize="8" fill="var(--accent-2)">private</text>
        <text x="328" y="160" textAnchor="middle" fontSize="8" fill="var(--accent-2)">connection</text>

        {/* Confluent Cloud */}
        <rect x="380" y="58" width="170" height="232" rx="12" fill="var(--panel)" stroke="var(--line)" />
        <text x="394" y="78" fontSize="11" fill="var(--fg)" fontWeight="600">Confluent Cloud</text>
        {services.map((sv, i) => (
          <g key={sv}>
            <rect x="398" y={100 + i * 56} width="134" height="40" rx="8" fill="var(--bg)" stroke="var(--accent)" />
            <text x="465" y={124 + i * 56} textAnchor="middle" fontSize="11" fill="var(--accent)">{sv}</text>
            <path d={`M356 152 C 374 152, 376 ${120 + i * 56}, 398 ${120 + i * 56}`} fill="none" stroke="var(--accent)" strokeWidth="1.5" className="flow" />
          </g>
        ))}

        {/* Test traffic */}
        <path d="M108 152 H160" stroke="var(--accent)" strokeWidth="2" className="flow" />
        <path d="M278 152 H300" stroke="var(--accent)" strokeWidth="2" className="flow" />
      </svg>
    </div>
  );
}

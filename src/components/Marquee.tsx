export default function Marquee() {
  const items = [
    'Business Analysis',
    'Veeva Vault DMS · QMS · CAPA',
    'n8n Automation Pipelines',
    'Flutter Mobile Development',
    'MCP Prompt Engineering',
    'GxP & FDA 21 CFR Part 11',
    'KVKK Compliance',
    'SaaS Product Development',
    'SQL · Azure DevOps · Jira',
  ]

  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden border-t border-b border-white/[0.07] py-4 bg-bg2 relative z-10">
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-3 font-mono text-[0.78rem] text-ink3 tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

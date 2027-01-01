const environments = ['AWS', 'Azure', 'Google Cloud', 'On-premises DC', 'Developer machines'];
const capabilities = ['Discover', 'Monitor', 'Enforce'];
const ratings = {
  yes: ['✓', 'Supported'],
  via: ['+', 'Requires integration'],
  preview: ['P', 'Preview'],
  no: ['–', 'Outside this route'],
  unknown: ['?', 'Unverified'],
} as const;
const enterpriseSources = {
  ms: ['Connected platforms','https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms'],
  logs: ['Activity collection','https://learn.microsoft.com/en-us/microsoft-agent-365/admin/third-party-agent-observability'],
  foundry: ['Foundry sync','https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/agent-365-integration'],
  collect: ['Foundry activity','https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-agent-365-data-collection'],
  rules: ['Foundry guardrails','https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview'],
  local: ['Local agent controls','https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-local'],
  sdk: ['Agent 365 SDK','https://learn.microsoft.com/en-us/microsoft-agent-365/developer/agent-365-sdk'],
  entra: ['Entra access rules','https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-autonomous-agents'],
  fleet: ['AWS fleet discovery','https://aws.amazon.com/about-aws/whats-new/2026/12/aws-agent-registry-fleet-view-governance/'],
  aws: ['Agent Registry','https://aws.amazon.com/bedrock/agentcore/faqs/'],
  export: ['AgentCore Observability','https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-get-started.html'],
  policy: ['AgentCore Policy','https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-getting-started.html'],
  g: ['Agent Registry','https://docs.cloud.google.com/agent-registry/overview'],
  gateway: ['Agent Gateway','https://docs.cloud.google.com/gemini/platform/govern/gateways/agent-gateway-overview'],
  logging: ['Gateway logs','https://docs.cloud.google.com/gemini/platform/govern/gateways/monitor-agent-gateway'],
  cross: ['Cross-cloud limits','https://docs.cloud.google.com/gemini/platform/govern/gateways/cross-cloud/overview'],
  labels: ['Registration labels','https://docs.cloud.google.com/gemini/platform/govern/gateways/cross-cloud/deploy-agents'],
  cluster: ['Cluster traces','https://docs.cloud.google.com/gemini/platform/govern/gateways/cross-cloud/observability'],
  ibm: ['IBM platform connectors','https://www.ibm.com/new/announcements/new-in-ibm-watsonx-orchestrate-expanded-third-party-agent-management-and-agent-identities'],
  runs: ['Trace Inspector','https://www.ibm.com/new/announcements/new-in-ibm-watsonx-orchestrate-cross-platform-agent-discovery-custom-evaluation-and-agentops-agent-goes-ga'],
  ibmlocal: ['Deployment limits','https://www.ibm.com/docs/en/watsonx/watson-orchestrate/base?topic=overview-controls'],
  analytics: ['Agent analytics','https://www.ibm.com/docs/en/watsonx/watson-orchestrate/base?topic=monitoring-agents'],
  sn: ['Discovery connectors','https://www.servicenow.com/community/si-control-tower-articles/super-intelligence-control-tower-ai-asset-inventory-and/ta-p/3630012'],
  traces: ['Cloud traces','https://www.servicenow.com/docs/r/zurich/intelligent-experiences/aict-configuring-trace-connections.html'],
  snapi: ['External traces','https://www.servicenow.com/docs/r/intelligent-experiences/mon-ai-monitor-external-ai-system.html'],
  tools: ['Gateway access rules','https://www.servicenow.com/community/si-control-tower-articles/client-based-access-control-in-ai-gateway-v4-0/ta-p/3617736'],
  arc: ['Arc device records','https://www.servicenow.com/docs/r/zurich/intelligent-experiences/aict-discovering-ai-assets.html'],
} as const;
type Rating = keyof typeof ratings;
type Cell = {status:[Rating,Rating,Rating]; note:string; refs:(keyof typeof sources)[]};
const external: Cell = {
  status:['no','via','via'],
  note:'AWS accepts published records for external agents. It does not scan this environment through registration. Export telemetry to AgentCore and route tool calls through its gateway for policy checks.',
  refs:['aws','export','policy'],
};
function cluster(platform:string):Cell {
  return {status:['preview','preview','preview'],note:'Limited preview for '+platform+'. Install the cross-cloud gateway and label workloads for automatic registration. The gateway logs and enforces policy on traffic it handles. Unlabelled deployments can be missed.',refs:['cross','labels','cluster']};
}
function imported(platform:string):Cell {
  return {status:['via','via','via'],note:'Connect '+platform+' to scan and import agents. Trace Inspector covers runs in Orchestrate. IBM gateway rules apply to mediated calls. Check direct calls in the source cloud separately.',refs:['ibm','runs']};
}
function tower(platform:string):Cell {
  return {status:['via','via','via'],note:'Configure discovery for '+platform+' and a separate trace connection. Blocking requires routing supported MCP tool calls through ServiceNow AI Gateway. Inventory alone cannot block a call.',refs:['sn','traces','tools']};
}
function devices(ref:keyof typeof sources):Cell {
  return {status:['unknown','unknown','unknown'],note:'I could not verify a built-in device control for finding, tracking or blocking locally installed assistants in this stack. Calls sent to a cloud service may still appear in its logs.',refs:[ref]};
}
const enterprise: Entry[] = [
  {name:'Microsoft',product:'Agent 365 + security tools',cells:[
    {status:['preview','preview','preview'],note:'The Bedrock connector covers supported Classic and AgentCore agents. Activity collection requires stored credentials and AWS logging. Network enforcement needs the private-preview Global Secure Access connector.',refs:['ms','logs']},
    {status:['yes','yes','yes'],note:'Published Foundry agents sync to the registry. Enable activity collection for supported agents. Foundry guardrails can block unsafe content. Tool-call inspection is a separate preview feature.',refs:['foundry','collect','rules']},
    {status:['preview','preview','no'],note:'Preview connectors discover Gemini Enterprise and Vertex AI Agent Engine agents. Enable Google logs and traces for activity. Agent 365 cannot apply runtime policy through these connectors. Enforce access in Google Cloud or the target service.',refs:['ms','logs']},
    {status:['no','via','via'],note:'The SDK does not scan your data centre. Integrate known agents, send OpenTelemetry traces and use Entra Conditional Access for protected resources. Other destinations need their own checks.',refs:['sdk','entra']},
    {status:['via','via','via'],note:'Defender for Endpoint identifies supported apps and usage on enrolled Windows and macOS devices. Intune blocking applies to supported Windows apps. This does not cover every local script or model.',refs:['local']},
  ]},
  {name:'AWS',product:'Agent Registry + AgentCore',cells:[
    {status:['yes','yes','yes'],note:'Agent Registry discovers supported AgentCore workloads. Enable observability for runs and configure AgentCore Policy for gateway tool calls. Unregistered agent detection on EKS is in preview.',refs:['fleet','export','policy']},
    external,external,external,devices('aws'),
  ]},
  {name:'Google Cloud',product:'Agent Registry + Gateway',cells:[
    cluster('Amazon EKS'),cluster('Azure Kubernetes Service (AKS)'),
    {status:['yes','yes','yes'],note:'Enable Agent Registry in the relevant projects for supported workloads. Agent Gateway can log calls and apply access rules on routed traffic. Check project boundaries and direct routes.',refs:['g','logging','gateway']},
    cluster('on-premises OpenShift and other conformant Kubernetes clusters'),devices('g'),
  ]},
  {name:'IBM',product:'watsonx Orchestrate',cells:[
    imported('Amazon AgentCore'),imported('Microsoft Foundry'),imported('Google Gemini Enterprise Agent Platform'),
    {status:['unknown','unknown','unknown'],note:'Verify the exact on-premises edition. IBM lists limitations for legacy agent analytics and controls. Cloud connector support alone does not establish equivalent coverage of private agents.',refs:['analytics','ibmlocal']},
    devices('ibm'),
  ]},
  {name:'ServiceNow',product:'Control Tower + AI Gateway',cells:[
    tower('Amazon Bedrock and AgentCore'),tower('Azure AI Foundry'),tower('Gemini Enterprise Agent Platform'),
    {status:['no','via','via'],note:'Manually recording a private agent does not discover it. Send traces through the API and route supported MCP tool calls through AI Gateway for restrictions.',refs:['arc','snapi','tools']},
    {status:['via','via','via'],note:'Arc only here. The fleet inventory tracks Arc installations and reporting status, and admins can block Arc on individual devices. This does not establish the same controls for other coding assistants.',refs:['arc']},
  ]},
];
const openSources = {
  flow: ['AWS sample and limits','https://github.com/aws-samples/sample-flowamp-ai-agent-governance'],
  aio: ['AIOStack Community features','https://github.com/aurva-io/AIOstack#community-vs-enterprise'],
  scan: ['Agent Discovery scanners','https://github.com/microsoft/agent-governance-toolkit/blob/main/agent-governance-python/agent-discovery/README.md'],
  lf: ['Langfuse core licence','https://github.com/langfuse/langfuse'],
  tracing: ['Tracing SDKs','https://langfuse.com/docs/observability/sdk/overview'],
  proxy: ['Gateway telemetry','https://github.com/agentgateway/agentgateway'],
  mcp: ['Tool authorisation','https://github.com/agentgateway/agentgateway/blob/main/examples/mcp-authorization/README.md'],
  opa: ['Decision logs','https://www.openpolicyagent.org/docs/management-decision-logs'],
  envoy: ['Envoy integration','https://www.openpolicyagent.org/docs/envoy'],
  nemo: ['NeMo Guardrails','https://github.com/NVIDIA-NeMo/Guardrails'],
  record: ['Tracing guardrail checks','https://docs.nvidia.com/nemo/guardrails/latest/observability/tracing/opentelemetry-logs'],
} as const;
type Entry = {name:string;product:string;cells:Cell[]};
const outside:Cell = {status:['no','no','no'],note:'The AWS sample documents AWS and Microsoft Foundry connectors. It does not cover this environment through those connectors.',refs:['flow']};
function kube(cluster:string):Cell {
  return {status:['via','via','no'],note:'Install the community collector on '+cluster+' with Linux kernel tracing (eBPF). It finds active AI workloads and records calls. It misses idle agents and managed services outside the cluster. Policy enforcement is a paid feature.',refs:['aio']};
}
function host(place:string,local=false):Cell {
  return {status:[local?'yes':'via','no','no'],note:'Run the scanner on '+place+'. It looks for known processes and configuration files. Treat matches as leads to check against your inventory. The scan does not trace or block calls.',refs:['scan']};
}
function applications(status:Cell['status'], action:string, refs:Cell['refs']):Cell[] {
  const locations=['an AWS workload you manage','an application you control in Azure','your own application on Google Cloud','a self-hosted service in your data centre','a local application you can configure'];
  return locations.map((location,i)=>({status,refs,note:'For '+location+', '+action+(i===4?' This does not cover other apps on the laptop.':'')}));
}
const projects: Entry[] = [
  {name:'FlowAMP',product:'AWS sample',cells:[
    {status:['via','via','via'],note:'Deploy the AWS sample with account roles to find supported agents. It tracks status and tagged costs, not full request traces. Its optional AgentCore gateway rule can block unapproved agents. Harden the sample before production.',refs:['flow']},
    {status:['via','unknown','no'],note:'Configure the Microsoft Foundry connector in the AWS deployment to list agents. I could not verify Azure activity monitoring. The optional policy applies at AWS gateways, not in Foundry.',refs:['flow']},
    outside,outside,outside,
  ]},
  {name:'AIOStack',product:'Community',cells:[
    kube('Amazon EKS'),kube('Azure Kubernetes Service'),kube('Google Kubernetes Engine'),kube('a compatible private Kubernetes cluster'),
    {status:['no','no','no'],note:'The cluster collector does not cover desktop applications. Use a host scanner for local discovery and instrument the applications you control.',refs:['aio']},
  ]},
  {name:'Agent Discovery',product:'Governance Toolkit',cells:[
    host('accessible EC2 instances, outside the managed Bedrock service'),host('Azure virtual machines you manage, outside the hosted Foundry service'),host('Compute Engine instances you manage, outside the hosted Gemini service'),host('authorised servers in your data centre'),host('a developer machine you are authorised to inspect',true),
  ]},
  {name:'Langfuse',product:'Core tracing',cells:applications(['no','via','no'],'send traces from its SDK or OpenTelemetry. Review agent steps, latency and cost. Tracing alone cannot find silent agents or stop a tool call.',['lf','tracing'])},
  {name:'agentgateway',product:'MCP tools',cells:applications(['no','via','via'],'route tool calls through the proxy. Log requests and restrict which tools a client can use. Direct connections bypass these checks.',['proxy','mcp'])},
  {name:'Open Policy Agent',product:'Policy checks',cells:applications(['no','via','via'],'send authorisation requests to OPA and log the decisions. The application or proxy must reject denied requests. Logs show decisions, not the final result of each action.',['opa','envoy'])},
  {name:'NeMo Guardrails',product:'Content checks',cells:applications(['no','via','via'],'check prompts and responses before passing them on. Export guardrail events and handle blocked results. Only content sent through these checks is covered.',['nemo','record'])},
];
const sources = {...enterpriseSources,...openSources};
export {environments, capabilities, ratings, sources, enterprise, projects};

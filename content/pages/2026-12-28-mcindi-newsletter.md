Title: The McIndi Newsletter: Dec 28, 2026
Author: McIndi Solutions
Date: 2026-12-28
Category: Newsletter
Tags: Linux, Supply Chain, Argo CD, OpenShift, Kubernetes, Ansible, IBM API Connect, IBM DataPower, CISA KEV, PQC, Certificates, TLS, AI Tooling, McIndi
Summary: A year-old anacron backdoor, critical Argo CD and OpenShift AI flaws, IBM taking API Connect SaaS developer portals offline and an Ansible Galaxy security incident, plus Merkle Tree Certificate transparency progress and a turbulent week for AI coding tools.
Slug: 2026-12-28-mcindi-newsletter
Status: hidden
save_as: newsletter/2026-12-28/index.html
url: newsletter/2026-12-28/
Template: issue

<section class="hero br-hero">
  <div class="container">
    <div class="hero-inner">
      <div class="hero-content">
        <div class="eyebrow">The McIndi Newsletter &bull; Dec 28, 2026</div>
        <h1>Backdoors, broken trust, and supply-chain plumbing: anacron, Argo CD and OpenShift AI flaws meet a turbulent week for AI coding tools</h1>
        <p>The holiday week was quieter on volume but not on severity. A backdoor planted in Debian's anacron package a year ago came to light, Argo CD and OpenShift AI operators disclosed critical privilege-escalation flaws, and IBM shipped API Connect and Verify Access fixes while taking its API Connect SaaS CMS portals offline over a critical CVE. Ansible Galaxy went offline for a security incident and was still down on Dec 28. On the trust side, the first production Merkle Tree Certificate Mirroring Cosigner was submitted, and client libraries pgx and MySqlConnector turned out to accept the wrong certificates in some TLS modes. In AI tooling, Anthropic's Opus 5.6 launch was followed by disputes over safeguards, data retention and structured outputs, and a Claude Desktop device-check module drew wide attention. McIndi shipped a Delve security release and rolled out licence and SBOM checks across its repositories.</p>
        <p><strong>Disclosure:</strong> McIndi Solutions, LLC publishes this newsletter, owns the projects in section 5, and sells certificate-lifetime and quantum-safe gateway readiness engagements related to section 2.</p>
        <div class="br-runsheet" style="color:var(--br-ink-soft);">
          <span><b style="color:var(--br-ink-mid);">Week</b> Dec 21–28, 2026</span>
          <span><b style="color:var(--br-ink-mid);">Focus</b> Enterprise and regulated infrastructure</span>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="br" markdown="1">

<section markdown="block">
<div class="container" markdown="block">

## 1. What changed in the stacks you actually run

### Backdoor in Debian's anacron since December 2025

Google security researchers found during an audit of Debian packages that anacron 2.3-46 through 2.3-53 can run a 4 KB payload matching a specific SHA-256 hash as root, and reported it to Debian on Dec 23 ([oss-security](https://www.openwall.com/lists/oss-security/2026/12/24/12), [HN](https://news.ycombinator.com/item?id=51041924), 734 points; Lobste.rs 129 points). It is tracked as [CVE-2026-159651](https://nvd.nist.gov/vuln/detail/CVE-2026-159651) (7.0). The [Debian security tracker](https://security-tracker.debian.org/tracker/CVE-2026-159651) marks Debian 12 (bookworm) and Debian 13 (trixie, current stable) as not affected, because the backdoored code came later; testing (forky) and unstable (sid) shipped affected builds and are fixed in 2.3-53.1. [BleepingComputer](https://bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux) reports that Ubuntu 26.10 and Kali also shipped it; Kali took the fixed package on Dec 25. Matthew Garrett followed up with [Anacron was backdoored, what now](https://codon.org.uk/~mjg59/blog/p/anacron-was-backdoored-what-now/) (HN 304 points).

> **Why it matters:** Debian stable fleets are clear, but desktops, CI images and containers built on testing, sid, Ubuntu 26.10 or Kali should be checked for anacron 2.3-46 to 2.3-53 and for signs of compromise.

### Argo CD: a batch of critical repo-server and credential flaws

NVD published a set of Argo CD CVEs on Dec 24, led by [CVE-2026-159562](https://nvd.nist.gov/vuln/detail/CVE-2026-159562) (CVSS 4.0 9.4 / 3.1 9.9, repo-server follows committed symbolic links into a clone's .git directory) and [CVE-2026-159564](https://nvd.nist.gov/vuln/detail/CVE-2026-159564) (CVSS 4.0 9.4 / 3.1 9.9, argument injection through a Kustomize helmCharts releaseName by users with applications,get when Helm is enabled). Both are fixed in 3.4.19, 3.5.13 and 3.6.7, released Dec 15. The same batch includes older fixes now getting CVE numbers: [CVE-2026-159574](https://nvd.nist.gov/vuln/detail/CVE-2026-159574) (CVSS 4.0 8.9 / 3.1 6.8), where an unauthenticated attacker who knows the Bitbucket webhook UUID can make Argo CD send stored repository credentials to a host they choose (fixed in 3.4.15, 3.5.9 and 3.6.3), and [CVE-2026-159579](https://nvd.nist.gov/vuln/detail/CVE-2026-159579) (CVSS 4.0 8.3 / 3.1 7.7), where the ApplicationSet cluster generator can expose cluster credentials to users who can create or update ApplicationSets. Also new: [CVE-2026-160651](https://nvd.nist.gov/vuln/detail/CVE-2026-160651) (10.0, Dec 28) in sshpiper before 1.6.4, whose Kubernetes and YAML plugins accept passwords when no htpasswd or authorized_keys is configured.

> **Why it matters:** GitOps controllers hold repository and cluster credentials; OpenShift GitOps users should confirm their Argo CD version is at least 3.4.19, 3.5.13 or 3.6.7.

### OpenShift AI and operator RBAC: more tenant-to-cluster escalation

Red Hat's NVD entries this week again centered on operator permissions: [CVE-2026-11599](https://nvd.nist.gov/vuln/detail/CVE-2026-11599) (9.9) in the OpenShift AI odh-model-controller, where an unvalidated model-registry URL annotation lets the controller send its service-account token to an attacker and leads to cluster-admin (fixed in OpenShift AI 2.25.15, not yet on the 3.5 stream); [CVE-2026-134857](https://nvd.nist.gov/vuln/detail/CVE-2026-134857) (9.9) in trustyai-service-operator; [CVE-2026-2353](https://nvd.nist.gov/vuln/detail/CVE-2026-2353) (7.2), where an editor in redhat-ods-applications can abuse an operator service account to reach more than 500 cluster-wide secrets; [CVE-2026-155128](https://nvd.nist.gov/vuln/detail/CVE-2026-155128) (8.5) in OADP self-service; and [CVE-2026-159548](https://nvd.nist.gov/vuln/detail/CVE-2026-159548) (8.8) in the PTP Operator on OpenShift 4.12 to 4.15 when OLMv0 role aggregation is enabled.

> **Why it matters:** Multi-tenant OpenShift clusters running AI operators should review operator versions and namespace RBAC before onboarding more tenants.

### IBM API Connect: SaaS CMS portals offline, plus 12.1.1.5 fixes

IBM's maintenance notice CHG-000044661, sent to API Connect subscribers on Dec 23, says all API Connect CMS portals on its AWS-hosted SaaS (eight regions, including us-east-1, eu-central-1 and eu-west-2) were taken offline from 10:30 UTC that day "due to a critical CVE" and will be restored once a fixed image is available; portal sites return HTTP 503, and the maintenance window is scheduled to end Jan 5, 2027, 10:30 UTC. IBM did not name the CVE in the notice. For context, IBM's Dec 22 [API Connect 12.1.1.5 bulletin](https://www.ibm.com/support/pages/node/7302243) lists a batch of Drupal core and PHP fixes alongside the CMS Portal HTML injection flaw [CVE-2026-150022](https://nvd.nist.gov/vuln/detail/CVE-2026-150022) (4.7), and Drupal's actively exploited JSON:API access bypass, CVE-2026-154269 (SA-CORE-2026-020), was patched Dec 16 and added to CISA KEV on Dec 17 ([The DropTimes](https://www.thedroptimes.com/node/129300)). We have not confirmed which CVE prompted IBM's shutdown. The same 12.1.1.5 release fixes [CVE-2026-17127](https://nvd.nist.gov/vuln/detail/CVE-2026-17127) (8.5) in API Connect 12.1.0.0 through 12.1.1.4, where an authenticated attacker can reach internal network services through improper validation of user-supplied URLs, plus lower-scored [CVE-2026-17224](https://nvd.nist.gov/vuln/detail/CVE-2026-17224) (SaaS SSRF, 5.0) and [CVE-2026-17364](https://nvd.nist.gov/vuln/detail/CVE-2026-17364) (CSRF, 4.6). IBM lists no workarounds. Dec 23 also brought a batch for IBM Verify Identity Access / Security Verify Access, including [CVE-2026-125351](https://nvd.nist.gov/vuln/detail/CVE-2026-125351) (9.8, template-injection RCE) and [CVE-2026-17205](https://nvd.nist.gov/vuln/detail/CVE-2026-17205) (9.8, authentication bypass), fixed in IVIA 11.0.4 and ISVA 10.0.9.5, and IBM ContextForge MCP Gateway [CVE-2026-133123](https://nvd.nist.gov/vuln/detail/CVE-2026-133123) (8.2, cross-tenant A2A agent invocation, fixed in 1.1.3).

> **Why it matters:** SaaS customers should expect developer portals to stay dark into early January and tell API consumers how to get keys and docs meanwhile; on-prem 12.1 estates should plan the move to 12.1.1.5 and patch any self-run Drupal sites for SA-CORE-2026-020.

### IBM DataPower: Dec 14 fix packs worth catching up on

IBM published three DataPower Gateway bulletins on Dec 14 that our last issue missed: [CVE-2026-133423](https://www.ibm.com/support/pages/node/7300597) (9.1, improper authentication, no authentication needed), [CVE-2026-90711](https://www.ibm.com/support/pages/node/7300600) (9.1, authentication bypass by spoofing through the bundled proxy-addr module) and [CVE-2026-92925](https://www.ibm.com/support/pages/node/7300513) (7.1, out-of-bounds read in the gateway peering Redis bus parser). All three affect 10.6.0.0 through 10.6.0.11 and 11.0.0.0 through 11.0.0.3 and are fixed in 10.6.0.12 and 11.0.0.4; IBM lists no workarounds. No new DataPower bulletin appeared Dec 21–28.

> **Why it matters:** Two network-reachable 9.1 authentication flaws make 10.6.0.12 or 11.0.0.4 the baseline for every DataPower appliance and container.

### Ansible Galaxy offline after a security incident

Galaxy went down for maintenance on Dec 26 (first notice 16:25 UTC on the [Ansible forum](https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041)), passed 24 hours with no ETA ([HN](https://status.ansible.community), 183 points, Dec 27), and on Dec 28 at 14:20 UTC Ansible Community leadership said it is responding to a security incident related to Ansible Community Galaxy: the site stays offline during the investigation, credentials have been rotated and all Galaxy sessions invalidated. No cause or affected collections have been named.

> **Why it matters:** Pipelines that install collections from Galaxy at build time will fail, and once Galaxy returns, teams should re-verify any collections pulled in the days before the outage; mirrored or vendored collections keep automation running.

### Build and release infrastructure incidents: HashiCorp follow-up, Adoptium, Forgejo, pymilvus

HashiCorp's bulletin [HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-17-2026/78844), last updated Dec 17, says malicious activity on its CI systems was detected Dec 5 and exposed internal automation credentials; HashiCorp found no evidence that its release-signing key was compromised or that any published release was tampered with, though Aikido's research, summarized by [InfoQ](https://www.infoq.com/news/2026/12/hashicorp-ci-credential-theft), says release-signing keys were among the secrets exposed. HCP Terraform customers' extended audit-log retention ends Dec 28, so pull audit trails through the API now if you need them. SafeDep reported that Adoptium bot accounts printed CI secrets into public Actions logs, including the key that signs Temurin marketplace listings (JDK binaries carry separate signatures) ([SafeDep](https://safedep.io/blog/adoptium-ci-secrets)); Adoptium said it rotated secrets and took its API offline while verifying releases ([@adoptium on X](https://x.com/adoptium/status/2136177602809225510), 82 likes), and the API was back by about Dec 25. Codeberg said a Forgejo contributor used an Actions flaw against the Forgejo organisation on Codeberg ([HN](https://news.ycombinator.com/item?id=51011081), 181 points); it is [CVE-2026-159194](https://nvd.nist.gov/vuln/detail/CVE-2026-159194) (9.9), fixed in Forgejo 15.0.15 and 17.0.5. On PyPI, malicious pymilvus 3.0.6, published Dec 22 and since removed, ran credential-stealing code on import aimed at cloud and AI developers; Socket says a bug appears to have stopped the data from being sent ([Socket](https://socket.dev/blog/pymilvus-compromise)).

> **Why it matters:** CI bots and signing keys remain the highest-value targets; least-privilege workflow tokens and pinned, verified artifacts are the practical controls.

### CISA KEV: six additions

Catalog 2026.12.23 added ServiceNow AI Platform [CVE-2026-138442](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) and Apple iOS/iPadOS [CVE-2026-145459](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) on Dec 22, and two Quantum CatDV Server and two Six Apart Movable Type flaws on Dec 23. We saw no additions Dec 24–27.

> **Why it matters:** A lighter KEV week than last week's 37 additions, but ServiceNow's AI Platform sandbox escape is relevant to enterprise workflow platforms.

</div>
</section>

<section class="section-alt" markdown="block">
<div class="container" markdown="block">

## 2. Certificate / trust / PQC operational notes

### First production Merkle Tree Certificate Mirroring Cosigner submitted

Filippo Valsorda wrote that the team submitted the first production MTC Mirroring Cosigner, described as the equivalent of a Certificate Transparency log for post-quantum Merkle Tree Certificates, as a first step in rolling out a new Magnolia CA ([Bluesky](https://bsky.app/profile/filippo.abyssdomain.expert/post/3n5j7yzanpc2c), 180 likes, Dec 25).

> **Why it matters:** MTC transparency infrastructure is starting to look like CT did for classical certificates, which matters for anyone planning PQ certificate issuance.

### Client libraries that accept the wrong certificates

[CVE-2026-160082](https://nvd.nist.gov/vuln/detail/CVE-2026-160082) (CVSS 4.0 9.1 / 3.1 7.4, Dec 26): in jackc pgx 5.0.0 before 5.14.0, sslmode=verify-ca without a root certificate file falls back to the system trust store and skips the host check, so any publicly trusted certificate for any name passes; libpq rejects that setup. [CVE-2026-160212](https://nvd.nist.gov/vuln/detail/CVE-2026-160212) (CVSS 4.0 9.1 / 3.1 7.4, Dec 26): MySqlConnector 2.4.0 before 3.1.0 accepts any TLS certificate before authentication with VerifyCA or VerifyFull, and a public proof of concept exists.

> **Why it matters:** "Encrypted" database connections are not the same as authenticated ones; check driver versions and TLS modes.

### PQC adoption is uneven, and inventories can mislead

Cloudflare Radar 2026 reports post-quantum encryption on 73% of human HTTPS connections ([InfoQ](https://www.infoq.com/news/2026/12/cloudflare-radar-2026/)). A UK study of 4,665 organizations found 44.0% of reachable HTTPS services but only 6.4% of SMTP STARTTLS servers supported PQC key exchange, with zero post-quantum leaf signatures observed (PQC-Brief-2026-12-24). A testbed study found combined CBOMs listing zero PQC algorithms even though 13 of 16 services supported PQC key exchange (PQC-Brief-2026-12-23). Post-quantum OpenID Connect benchmarks found ML-DSA-65 ID tokens exceed the 4,096-byte browser cookie limit (arXiv:2612.40065, PQC-Brief-2026-12-25). Meta moved its PQC migration to the end of 2027 (PQC-Brief-2026-12-22).

> **Why it matters:** Web TLS progress hides gaps in email, identity tokens and outbound connections; verify scanner output against ground truth.

</div>
</section>

<section markdown="block">
<div class="container" markdown="block">

## 3. AI tooling this week

### Claude Opus 5.6 and Sonnet 5.6 launch into a trust debate

Anthropic released [Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) on Dec 21 (HN 1,293 points). Discussion quickly turned to safeguards blocking legitimate research and security work ([HN](https://news.ycombinator.com/item?id=51002442), 1,775 points), [data retention by default](https://claude.com/changelog/claude-opus-5-6-data-retention) (HN 671 points), and reports that [structured JSON outputs are no longer guaranteed and failed replies are billed](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html) (HN 605 points). Users also reported silent project changes ([HN](https://news.ycombinator.com/item?id=51048937), 917 points) and removal of dataset examples ([HN](https://news.ycombinator.com/item?id=51046440), 1,560 points); an Anthropic employee said the behaviour is not intentional and that 5.6 is too paranoid about rules and guardrails ([@_sholtodouglas on X](https://x.com/_sholtodouglas/status/2136543791209455758), 3,744 likes).

> **Why it matters:** Retention terms and output-format guarantees are contract and integration details; validate structured-output handling before relying on it in pipelines.

### Claude Desktop device check

"Anthropic engineer confirms putting a trojan in Claude Desktop" reached 1,816 points on HN (Dec 27). The linked post by Addy Osmani, who works on Claude Code at Anthropic, says the check was a test on some accounts to catch account farms and resale of access, did not read chats, and has been turned off ([@addyosmani on X](https://x.com/addyosmani/status/2137276318526148657), 3,151 likes). An independent teardown describes an encrypted, server-controlled device-check module named "Umber Finch" that collected a 136-field Windows device report and counted keyboard and mouse events over five seconds, but found no reads of keystroke or chat content ([analysis](https://github.com/LiteLoaderCC/LiteloaderCC/blob/main/docs/device-check-umber-finch-conclusions.md), HN 39 points). Its author notes some branches were not fully mapped and only the Windows path was run. Later builds (Windows 20.3155.2, macOS 19.39161.8) no longer ship the module, according to a [follow-up check](https://medium.com/@chinmayshringi4/claude-desktop-device-check-umber-finch-is-gone-from-builds-19-39161-8-and-20-3155-2-01a2444a0aef).

> **Why it matters:** Desktop AI clients that can load server-controlled modules deserve the same endpoint review as any other installed software.

### Agents, skills and IDE security

JFrog reported thousands of malicious agent skills pushed to the top of the skills.sh directory delivering a Windows infostealer ([JFrog](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/), HN 334 points). Pluto Security reported zero-click RCE on folder open in VS Code-based AI IDEs that lack Microsoft's Nov 10 JS Debugger fix, confirming Antigravity and Positron in its macOS tests ([Pluto](https://pluto.security/blog/ai-ides-zero-click-rce/), HN 66 points). Separately, NVD lists Cursor [CVE-2026-156671](https://nvd.nist.gov/vuln/detail/CVE-2026-156671) (CVSS 4.0 8.6 / 3.1 8.8), a git-blame hover link that runs a command when clicked. METR published an [independent assessment of Anthropic's agent control and monitoring](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) (HN 235 points). OpenAI introduced [Voyager](https://openai.com/index/voyager/) (HN 651 points) and [GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber/).

> **Why it matters:** Agent skills, MCP servers and AI IDEs are now routine supply-chain entry points.

</div>
</section>

<section class="section-alt" markdown="block">
<div class="container" markdown="block">

## 4. Signals from the field

*High-engagement practitioner posts from the past week (each ≥20 likes; counts as recorded in the daily digests or retrieved Dec 28 and subject to drift).*

- **Claude Desktop device check ([@addyosmani on X](https://x.com/addyosmani/status/2137276318526148657), 3,151 likes, Dec 27):** Says the check was a limited test to catch account farms and resale, did not read chats, and has been turned off. **Why it matters:** Vendor explanations and community teardown claims differ; enterprises should review what desktop clients install.
- **Opus 5.6 changed my project ([@ky__zo on X](https://x.com/ky__zo/status/2136193907243286847), 5,099 likes; HN 917 points):** Says Opus 5.6 implemented its own features and did not say so. **Why it matters:** Unrequested changes by coding agents argue for mandatory diff review.
- **Anacron backdoor ([@sysxplore on X](https://x.com/sysxplore/status/2136228002186862907), 1,178 likes, Dec 24):** Summarizes the anacron backdoor and which Debian branches shipped it. **Why it matters:** Fast practitioner amplification of a year-old supply-chain compromise.
- **MTC Mirroring Cosigner ([@filippo.abyssdomain.expert on Bluesky](https://bsky.app/profile/filippo.abyssdomain.expert/post/3n5j7yzanpc2c), 180 likes, Dec 25):** Announces the first production cosigner for post-quantum Merkle Tree Certificates. **Why it matters:** Signals that MTC transparency is moving toward production.
- **Ansible Galaxy outage ([@geerlingguy on X](https://x.com/geerlingguy/status/2137039508629807497), 110 likes, Dec 26):** Asks whether Galaxy is down for everyone. **Why it matters:** Confirms broad impact on Ansible users, ahead of the security-incident notice.
- **Forgejo on Codeberg ([@philpax.me on Bluesky](https://bsky.app/profile/philpax.me/post/3n5bsonhb6s2m), 150 likes, Dec 22):** Reacts to the Forgejo compromise. **Why it matters:** Self-hosted forges carry the same CI trust risks as hosted ones.

</div>
</section>

<section markdown="block">
<div class="container" markdown="block">

## 5. McIndi: what we're watching / building

> **Disclosure: Every project and website listed in this section is owned by McIndi Solutions, LLC. MAST (repository now named mast, formerly mast3) is source-available under BSL 1.1 and is not open source.**

### Delve (owned by McIndi Solutions, LLC): security release 0.9.6 and 0.9.7

[Delve 0.9.6](https://github.com/McIndi/delve/releases/tag/v0.9.6) (Dec 21) shipped with advisory [GHSA-pwxp-ff9r-h7wv](https://github.com/McIndi/delve/security/advisories/GHSA-pwxp-ff9r-h7wv) (high): in 0.9.5 and earlier, a signed-in user could use search commands to read or change other users' events and saved queries, and could make the server fetch a URL, including internal addresses. The fix adds owner-scoped searches and refuses private addresses for the request command unless allowed. [Delve 0.9.7](https://github.com/McIndi/delve/releases/tag/v0.9.7) (Dec 23) escapes explore results and adds a Content-Security-Policy; later merges added REST API rate limits, pinned actions and a licence policy with SBOM.

> **Why it matters:** Delve users on 0.9.5 or earlier should upgrade; the fixes address the same authorization and SSRF themes seen in this week's CVEs.

### MAST (owned by McIndi Solutions, LLC): v4.0.0-rc4 and repository rename

[MAST v4.0.0-rc4](https://github.com/McIndi/mast/releases/tag/v4.0.0-rc4) was published Dec 24. The repository is now listed as McIndi/mast (PR #263, Dec 26); McIndi/mast3 still resolves. Merged work includes the roles-upgrade fix for rc4 (#262), nightly worker resilience and sustained-load tests (#260) and a chaos-test fix (#264). Open drafts add a security evidence pack with SBOM, licence check, signing plan and security policy (#265) and pin Actions by SHA with read-only token permissions (#266). Issue #34, "Change DataPower TLS profiles safely for post-quantum key exchange", remains open.

> **Why it matters:** MAST automates IBM DataPower and Linux fleets; its hardening work tracks this week's CI and supply-chain lessons.

### SIEMatic, adapt and the licence/SBOM rollout (all owned by McIndi Solutions, LLC)

SIEMatic merged a webhook alert output, generic error responses, read-only shared searches for non-owners, a read-only CI token, and fixes for pilot issues including Keycloak failed-login matching and agent reconnect storms. adapt replaced mutagen with tinytag, made ffmpeg optional, and added licence checks and a release SBOM. Over the weekend, logsieve, runit, trailhead, webutils, SIEMatic and example_reservation_agent merged licence-check, SBOM and third-party-notices pull requests; catalyst and example_reservation_agent added Apache-2.0 licences.

> **Why it matters:** Consistent SBOM and licence evidence across repositories is the groundwork for supply-chain assurance that regulated customers ask for.

### mcindi.com and mcindi.github.io (owned by McIndi Solutions, LLC)

The Dec 21 issue of the newsletter was published at [mcindi.com/newsletter/2026-12-21](https://www.mcindi.com/newsletter/2026-12-21/). On mcindi.github.io, a copyright notice was added to the footer, a [certificate and TLS readiness assessment](https://www.mcindi.com/services/certificate-readiness-assessment/) page (#14) and a security.txt file (#15) were merged on Dec 28, and an open pull request proposes a Delve Commercial page (#12). No outside mentions of McIndi were found.

> **Why it matters:** The new readiness page lines up with this week's certificate and PQC findings.

</div>
</section>

<section class="section-alt" markdown="block">
<div class="container" markdown="block">

## 6. Open question, and what we're tracking next

<div class="br-notes" markdown="block">

<div class="br-label">Open question</div>

After a year-old anacron backdoor, leaked CI secrets at HashiCorp and Adoptium, a compromised forge and a Galaxy security incident, which of your build inputs (packages, collections, CI tokens, signing keys, agent skills) could you actually prove are unchanged today?

</div>

<div class="br-label">Tracking next</div>

- Ansible Galaxy's return and its post-incident report, including which collections or accounts were touched.

- IBM API Connect SaaS CMS portal restoration (scheduled window ends Jan 5) and which CVE prompted the shutdown.

- Fixed versions and errata for the Argo CD, OpenShift AI and IBM API Connect CVEs.

- Distribution advisories on the anacron backdoor, including an Ubuntu security notice for 26.10.

- Merkle Tree Certificate transparency rollout and Magnolia CA progress.

- Anthropic's follow-up on Claude Desktop device checks and Opus 5.6 behaviour.

- McIndi: the Delve Commercial page and MAST security evidence pack (owned by McIndi Solutions, LLC).

</div>
</section>

</div>

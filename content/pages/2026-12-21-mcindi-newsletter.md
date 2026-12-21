Title: The McIndi Newsletter: Dec 21, 2026
Author: McIndi Solutions
Date: 2026-12-21
Category: Newsletter
Tags: Linux, Keycloak, OpenShift, Kubernetes, Ansible, Node.js, PgBouncer, Redis, CISA KEV, PQC, Certificates, SSH, AI Tooling, McIndi
Summary: The Linux "Dirty Wrap" kernel bug and Keycloak CVE-2026-127227 hit production stacks alongside 37 new CISA KEV entries, while GitLab.com and yubikey-agent put post-quantum SSH into live use and Magnolia and DigiCert move Merkle Tree Certificates forward.
Slug: 2026-12-21-mcindi-newsletter
Status: hidden
save_as: newsletter/2026-12-21/index.html
url: newsletter/2026-12-21/
Template: issue

<section class="hero br-hero">
  <div class="container">
    <div class="hero-inner">
      <div class="hero-content">
        <div class="eyebrow">The McIndi Newsletter &bull; Dec 21, 2026</div>
        <h1>Identity, kernels, and post-quantum plumbing: Keycloak and Linux "Dirty Wrap" hit production stacks as post-quantum SSH goes live</h1>
        <p>This was a heavy patching week across the core infrastructure stack. A kTLS bug in the Linux kernel ("Dirty Wrap") exposed kernels since v4.20 to local root escalation and possible container escape, Keycloak disclosed a CVSS 9.6 brokered-login account takeover, Cisco disclosed an actively exploited CVSS 10.0 remote code execution flaw in its ASA and FTD firewall VPN web server, Node.js 26 and PgBouncer shipped critical fixes, Redis confirmed that stolen GitHub tokens reached the build environment that holds its APT signing key, and CISA added 37 vulnerabilities to KEV. On the trust side, post-quantum cryptography moved closer to running plumbing: GitLab.com and yubikey-agent turned on post-quantum hybrid SSH keys, Geomys announced Magnolia (a free European post-quantum CA it is building on Merkle Tree Certificates), DigiCert opened test-only Merkle Tree Certificates, and AWS moved up its ACM post-quantum certificate target. In AI tooling, Anthropic's research-preview verification language Rattle drew scrutiny alongside developer pushback over new limits on pretraining work, while Bun 1.5 made its AOT compiler generally available.</p>
        <p><strong>Disclosure:</strong> McIndi Solutions, LLC publishes this newsletter, owns the projects in section 5, and sells certificate-lifetime and quantum-safe gateway readiness engagements related to section 2.</p>
        <div class="br-runsheet" style="color:var(--br-ink-soft);">
          <span><b style="color:var(--br-ink-mid);">Week</b> Dec 14–21, 2026</span>
          <span><b style="color:var(--br-ink-mid);">Focus</b> Enterprise and regulated infrastructure</span>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="br" markdown="1">

<section markdown="block">
<div class="container" markdown="block">

## 1. What changed in the stacks you run

### Linux "Dirty Wrap" (CVE-2026-145930): root escalation on kernels since v4.20

Disclosed on [oss-sec](https://seclists.org/oss-sec/2026/q4/1214) ([HN discussion](https://news.ycombinator.com/item?id=50928210)), [CVE-2026-145930](https://nvd.nist.gov/vuln/detail/CVE-2026-145930) is a kTLS bug that affects Linux kernels from v4.20 (2018) until the fix in v7.4-rc6. An unprivileged local user can overwrite the page cache of files it can only read, and so escalate to root. The reporter verified the exploit on six major distributions with default settings, and notes that RHEL 8.10's 4.18 kernel is also affected because the vulnerable code was backported. On hosts that load the `tls` kernel module at boot or login (the reporter names Ubuntu 22.04, Ubuntu 24.04 and SLES 16.1 on AWS), it is reachable from inside containers and can lead to host root. Fixes shipped for all supported stable branches on Dec 14 (6.1.195, 6.6.165, 6.12.122, 6.18.68 and 7.3.9).

> **Why it matters:** Prioritize kernel updates across RHEL, Fedora, OpenShift worker nodes and container hosts, and check whether the `tls` module is loaded on nodes that cannot reboot immediately.

### Keycloak brokered-login account takeover (CVE-2026-127227, CVSS 9.6)

Published in NVD on Dec 15 ([HN discussion](https://news.ycombinator.com/item?id=50942394)), [CVE-2026-127227](https://nvd.nist.gov/vuln/detail/CVE-2026-127227) affects Keycloak's external identity brokering flow. Keycloak records that the post-broker login flow was completed, but not which user completed it. As described by NCSC-NL, an attacker with a valid account at a brokered identity provider can log in as any local user, including realm administrators, without the victim's password or MFA. Keycloak 26.8.3 fixes it. The same batch included [CVE-2026-114461](https://nvd.nist.gov/vuln/detail/CVE-2026-114461) (WebAuthn passwordless identity swap, 8.1) and [CVE-2026-133434](https://nvd.nist.gov/vuln/detail/CVE-2026-133434) (client registration accepting revoked tokens and tokens of disabled users or clients, 8.1).

> **Why it matters:** Any Keycloak realm that uses external IdP brokering is at account-takeover risk. Patch first, then audit recent brokered admin sessions.

### Cisco ASA and FTD VPN web server RCE (CVE-2026-131524, CVSS 10.0), exploited in the wild

On Dec 16, Cisco published an [advisory](https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.html) for [CVE-2026-131524](https://nvd.nist.gov/vuln/detail/CVE-2026-131524), a heap-based buffer overflow in the VPN web server of Cisco Secure Firewall ASA and Secure Firewall Threat Defense (FTD) software. An unauthenticated, remote attacker can send crafted HTTP requests to crash the device or run code as root, which Cisco says could lead to "complete compromise of the affected device." Devices are affected only if they run a vulnerable release with IKEv2 remote access VPN with client services, or SSL VPN (`webvpn`), enabled on an interface. Secure Firewall Management Center is not affected. Cisco's PSIRT became aware of active exploitation in November, there are no workarounds, and CISA added the CVE to KEV the same day the advisory was published. The first fixed releases shipped in Cisco's September 2026 hardening release, but Cisco notes those releases do not include the fixes from its separate SSL VPN advisory, so use the Cisco Software Checker and that advisory's Fixed Software section to choose a target release.

> **Why it matters:** Remote access VPN gateways are a common front door in regulated environments. Upgrade any ASA or FTD device with SSL VPN or IKEv2 client services enabled, and treat a device that ran a vulnerable release with those features on as possibly compromised: CISA's KEV entry calls for forensic triage, and an upgrade does not remove an attacker who is already in.

### Node.js 26.15.1 and PgBouncer 1.26.2 fix critical flaws

Node.js shipped 26.15.1 on Dec 17 and published a [notice](https://nodejs.org/blog/vulnerability/december-2026-json-parse-vulnerability) for [CVE-2026-143945](https://nvd.nist.gov/vuln/detail/CVE-2026-143945) (CVSS 9.8), a V8 `JSON.parse()` memory-corruption bug. A remote, unauthenticated caller who can send JSON can crash a Node.js 26 process and, as demonstrated to the project, run code. Node.js 22 and 24 are not affected. PgBouncer released [1.26.2](https://www.pgbouncer.org/2026/12/pgbouncer-1-26-2) on Dec 15 with fixes for ten CVEs, led by [CVE-2026-145683](https://nvd.nist.gov/vuln/detail/CVE-2026-145683) (9.9, SQL as another user across pools), [CVE-2026-145679](https://nvd.nist.gov/vuln/detail/CVE-2026-145679) (9.8, wrong HBA rule for replication connections) and [CVE-2026-145680](https://nvd.nist.gov/vuln/detail/CVE-2026-145680) (9.8, empty-password SCRAM logins).

> **Why it matters:** Both sit in the request path of API tiers and PostgreSQL clusters. Treat Node.js 26 and PgBouncer upgrades as emergency maintenance.

### OpenShift, Ansible Automation Platform, and Kubernetes multi-tenant isolation CVEs

Red Hat's disclosures this week centered on RBAC and namespace boundaries. [CVE-2026-151697](https://nvd.nist.gov/vuln/detail/CVE-2026-151697) (CVSS 8.8) in the Ansible Automation Platform gateway means in-place upgrades to AAP 2.6 or 2.7 can leave organization- and team-scoped role assignments without stable identifiers, which can remove access or, when numeric keys collide, grant Organization Administrator rights. OLMv0 role aggregation flaws hit OpenShift Data Foundation ([CVE-2026-154890](https://nvd.nist.gov/vuln/detail/CVE-2026-154890), 9.9) and the eBPF Manager Operator ([CVE-2026-154903](https://nvd.nist.gov/vuln/detail/CVE-2026-154903), 9.9), alongside Automation Portal ([CVE-2026-151681](https://nvd.nist.gov/vuln/detail/CVE-2026-151681), 9.9), Automation Orchestrator ([CVE-2026-151682](https://nvd.nist.gov/vuln/detail/CVE-2026-151682), 9.1), the OpenShift Logging LokiStack gateway ([CVE-2026-151407](https://nvd.nist.gov/vuln/detail/CVE-2026-151407), 6.5) and `kubev2v/forklift`, the upstream of Migration Toolkit for Virtualization ([CVE-2026-119789](https://nvd.nist.gov/vuln/detail/CVE-2026-119789), 9.1). Upstream, Kubernetes Cluster API Provider Azure (CAPZ) disclosed two namespace-validation bypasses ([CVE-2026-150035](https://nvd.nist.gov/vuln/detail/CVE-2026-150035) and [CVE-2026-153060](https://nvd.nist.gov/vuln/detail/CVE-2026-153060), both 9.9), fixed in 1.26.3, 1.27.2 and 1.28.2.

> **Why it matters:** Multi-tenant clusters and AAP upgrade plans need explicit RBAC checks before and after operator or platform updates.

### Redis GitHub breach reaches its APT signing environment; HCP Terraform restores service with auto-apply off

Redis [confirmed](https://redis.io/blog/security-incident-redis-development-systems-122026/) ([HN, Dec 16](https://news.ycombinator.com/item?id=50922284); [HN, Dec 18](https://news.ycombinator.com/item?id=50956108)) that on Dec 14 an attacker used compromised GitHub tokens, reported as belonging to two engineers, to add secret-dumping workflows to public and internal repositories. The attacker took 8.4 MB of backup data from 26 entry-level customer databases, and workflows requested the build environment that holds the private key for the `packages.redis.io` APT indexes. Redis replaced its signing key on Dec 16 with separate APT and RPM keys, and said on Dec 17 that its review found no Redis software was modified. Separately, HashiCorp restored HCP Terraform on Dec 15 ([status](https://status.hashicorp.com/incidents/01M9W3KK98B4ENHPNQQ8FFCM7A), bulletin HCSEC-2026-64) with auto-apply turned off on all workspaces, and extended audit-log retention to cover Nov 26 through Dec 28.

> **Why it matters:** If you install from `packages.redis.io`, remove the old key and configure the new APT or RPM key before your next install. Audit HCP Terraform workspace settings and logs before you turn auto-apply back on.

### CISA KEV adds 37 exploited vulnerabilities in four days

The [CISA KEV catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (version 2026.12.18, 1,861 entries) added 37 entries from Dec 15 to Dec 18, including Broadcom VMware vCenter Server vmdir authentication bypass ([CVE-2026-123903](https://nvd.nist.gov/vuln/detail/CVE-2026-123903), reportedly used in an intrusion that extracted the vCenter STS SAML signing key), Cisco ASA/FTD VPN web server RCE ([CVE-2026-131524](https://nvd.nist.gov/vuln/detail/CVE-2026-131524), covered above), Argo CD ([CVE-2024-37152](https://nvd.nist.gov/vuln/detail/CVE-2024-37152)), Vercel Next.js ([CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927)), Grafana ([CVE-2025-4123](https://nvd.nist.gov/vuln/detail/CVE-2025-4123)), F5 BIG-IP ([CVE-2026-41225](https://nvd.nist.gov/vuln/detail/CVE-2026-41225)), PingAM ([CVE-2026-133146](https://nvd.nist.gov/vuln/detail/CVE-2026-133146)), Barracuda ESG ([CVE-2026-151754](https://nvd.nist.gov/vuln/detail/CVE-2026-151754)), SAP NetWeaver ([CVE-2026-120017](https://nvd.nist.gov/vuln/detail/CVE-2026-120017)), two Acronis Backup flaws, and eight Mitel MiCollab/MiVoice flaws with a federal due date of today, Dec 21.

> **Why it matters:** Perimeter appliances, identity systems and CI/CD controllers dominate this KEV wave. Check patch status before holiday freezes lock change windows.


</div>
</section>

<section class="section-alt" markdown="block">
<div class="container" markdown="block">

## 2. Certificate, trust and PQC operational notes

### Magnolia announced as a free European post-quantum CA; DigiCert opens test-only Merkle Tree Certificates

On Dec 17, Geomys (Filippo Valsorda and team) [announced Magnolia](https://blog.magnolia-ca.eu/hello/) ([HN discussion](https://news.ycombinator.com/item?id=50942178)), a free post-quantum certificate authority operated from Europe that will offer Merkle Tree Certificates (MTCs) through ACME. Magnolia is not issuing certificates to the public yet and gives no date for general availability, though it offers some experimental services for testing implementations. The same day, DigiCert [opened early access](https://www.digicert.com/news/digicert-opens-early-access-to-merkle-tree-certificates) to MTCs for interoperability testing only, with production MTCs planned for 2027. Chrome has said it has no immediate plan to add traditional X.509 certificates containing post-quantum cryptography to its root store and is backing MTCs instead.

> **Why it matters:** Merkle Tree Certificates look like the practical path to post-quantum authentication on the web. ACME client and TLS library teams can start interoperability testing now, ahead of production issuance.

### Post-quantum hybrid SSH goes live on GitLab.com and YubiKeys

On Dec 18, GitLab.com [turned on support](https://about.gitlab.com/blog/gitlabcom-now-supports-post-quantum-ssh/) for hybrid `ssh-mldsa44-ed25519` SSH keys, which need OpenSSH 10.6 or later. Three days later, Filippo Valsorda released [yubikey-agent v0.2.0](https://words.filippo.io/yubikey-agent-pqc/), which can generate post-quantum hybrid SSH keys on current YubiKey 4 and 5 devices and the upcoming YubiKey 6. He also released Typage v0.4.0, which uses post-quantum keys by default ([Bluesky](https://bsky.app/profile/filippo.abyssdomain.expert/post/3n54ofmycxa2c)), and noted that last week's Go releases move Go modules to post-quantum signatures and shift some TLS negotiations off 256-bit elliptic curves ([Bluesky](https://bsky.app/profile/filippo.abyssdomain.expert/post/3n4wxaw272v2c)).

> **Why it matters:** Developer SSH and Go supply-chain signing now have post-quantum upgrades that work on hardware many teams already own.

### AWS moves up ACM PQC certificates; Pre-Q-Day Watch counts 3,307 sites on P-256 CA chains

AWS [updated its PQC plan](https://aws.amazon.com/blogs/security/accelerating-pqc-migration-on-aws/) on Dec 16: 90% of AWS services already support post-quantum key exchange on public endpoints, the rest are due by March 2027, and the target for issuing post-quantum certificates in AWS Certificate Manager moved up to Dec 31, 2027. On Dec 14, AWS also [extended sign-in sessions](https://aws.amazon.com/blogs/security/extend-aws-sign-in-duration-up-to-90-days-for-aws-cli-sdk-and-mcp/) for the AWS CLI, SDK and MCP to up to 90 days, with refresh tokens for extended sessions signed with ML-DSA. On Dec 18, Microsoft [moved its PQC migration target](https://cyberscoop.com/microsoft-accelerates-post-quantum-cryptography-2027-linux-foundation/) for critical products and services up to the end of 2027, citing an AI-accelerated threat landscape. Meanwhile, the [Pre-Q-Day Watch](https://arxiv.org/abs/2612.25886) paper (Mengxiao Wang and Nitesh Saxena, submitted Dec 16) found 3,307 tracked sites still on certificate chains with a P-256 CA key, a number that fell by only 4 in its first week. Chrome, Edge and Safari plan to distrust such chains from March 15, 2027.

> **Why it matters:** Checking TLS key exchange is not enough. Audit full certificate chains now so P-256 intermediates do not break browser clients in March.

### Inventory guidance matures

The [NIST NCCoE PQC FAQ](https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/FAQ/) (updated Dec 17) describes how five existing log sources (cloud control plane and KMS, network and load balancer, OS and endpoint, identity provider, and PKI and CA logs) can feed a cryptographic inventory. The UK NCSC [said on Dec 16](https://www.ncsc.gov.uk/blogs/supporting-the-uk-through-the-migration-to-post-quantum-cryptography) that it will publish guidance on what to ask suppliers early in the new year, and update its IPsec and PKI guidance with PQC configurations in February. W3C published [What W3C is doing on cryptographic agility and PQC transition](https://www.w3.org/news/2026/what-w3c-is-doing-on-cryptographic-agility-and-pqc-transition/) on Dec 17.

> **Why it matters:** Operational PQC migration is an inventory and key-lifecycle problem first. Start from the logs you already collect.


</div>
</section>

<section markdown="block">
<div class="container" markdown="block">

## 3. AI tooling this week

### Anthropic's Rattle language and developer pushback over pretraining limits

Anthropic published [Rattle](https://github.com/anthropics/rattle) ([HN discussion](https://news.ycombinator.com/item?id=50953345); [The New Stack](https://thenewstack.io/anthropic-rattle-verified-language/)), a research-preview, Rust-like, dependently typed language for end-to-end verified programs, which its README pitches for a time when LLMs write most code. On Dec 19, Modestas Valauskas published [Three bugs in Anthropic's verified Rattle parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/) ([HN discussion](https://news.ycombinator.com/item?id=50958822)), arguing that the parser's grammar rejects three kinds of programs it should accept. Separately, Anthropic said on Dec 18 that, starting with its next Opus model, it will [block Claude from assisting with LLM pretraining research](https://www.anthropic.com/news/expanding-safeguards-ai-research). The move drew pushback on HN, including a widely discussed "MIT + NO CLAUDE" license ([HN discussion](https://news.ycombinator.com/item?id=50966598)).

> **Why it matters:** Formal-verification claims still need independent review of the spec itself, and shifting model terms are a reason to keep multi-provider options in engineering workflows.

### Bun 1.5 ships its AOT compiler; OpenAI expands Skydive

Bun 1.5 brought ahead-of-time compilation to a stable release ([The New Stack](https://thenewstack.io/bun-javascript-aot-compiler/)); Bun creator Jarred Sumner said compiling Claude Code ahead of time cut its memory and CPU use by 40% each. OpenAI launched [Skydive](https://openai.com/index/meet-skydive/) ([HN discussion](https://news.ycombinator.com/item?id=50895017)), which lets ChatGPT see the screen and click, type and navigate apps, first in the macOS desktop app and, from Dec 18, on Windows. At QCon AI NY, OpenAI described how its "software factory" moved the bottleneck from writing code to review, source control and testing ([InfoQ](https://www.infoq.com/news/2026/12/openai-software-factory/)). Go published [Go Contributions in the LLM Era](https://go.dev/blog/llm-era) ([HN discussion](https://news.ycombinator.com/item?id=50905666)), and GitHub announced in public preview that [GitHub Apps now trust Actions workflows as credentials](https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/), so a workflow can get a short-lived app token without storing the app's private key.

> **Why it matters:** Tighter CI credential models and explicit maintainer policies matter more as agents move onto developer desktops and into repositories.


</div>
</section>

<section class="section-alt" markdown="block">
<div class="container" markdown="block">

## 4. Signals from the field

Counts as of Dec 21, morning ET.

- **Bluesky, 676 likes / 160 reposts:** Filippo Valsorda on Magnolia, "Geomys is building a CA!" ([@filippo.abyssdomain.expert](https://bsky.app/profile/filippo.abyssdomain.expert/post/3n4vcnlfths2a), Dec 17). *Section 2.* **Why it matters:** A credible independent push to put MTCs into practice alongside commercial CAs.

- **Bluesky, 165 likes:** "The new yubikey-agent v0.2.0 supports post-quantum hybrid SSH keys for both existing and upcoming YubiKeys!" ([@filippo.abyssdomain.expert](https://bsky.app/profile/filippo.abyssdomain.expert/post/3n55ecvz4eb2c), Dec 21). *Section 2.* **Why it matters:** Teams piloting post-quantum SSH no longer have to wait for new hardware tokens.

- **Bluesky, 33 likes / 16 reposts:** Kat Cosgrove relays a joint statement from the Kubernetes Steering Committee, Security Response Committee, SIG Security and etcd Security about the "unauthorized inclusion of Kubernetes and etcd in an unknown bug bounty program" ([@kat.lol](https://bsky.app/profile/kat.lol/post/3n4q7byz6mk2i), Dec 15). **Why it matters:** Check official disclosure channels before you submit a vulnerability report.

- **Bluesky, 247 likes / 29 reposts:** Dare Obasanjo cites The Information: Grok's share of model usage in Cursor (now Grok Build) fell from 39% in August to 19% in November as users switched to Claude ([@carnage4life.bsky.social](https://bsky.app/profile/carnage4life.bsky.social/post/3n55aimeqls2z), Dec 21). The underlying report is paywalled and we have not seen it. **Why it matters:** Developers keep picking models per task rather than accepting an IDE's default.


</div>
</section>

<section markdown="block">
<div class="container" markdown="block">

## 5. McIndi: what we're watching and building

> **Disclosure: every project in this section is owned by McIndi Solutions, LLC, which publishes this briefing. MAST (`mast3`) is source-available under the Business Source License 1.1 and is not open source.**

Facts come from the public repositories.

### MAST (mast3), McIndi-owned

[McIndi/mast3](https://github.com/McIndi/mast3) merged 38 pull requests from Dec 14 to Dec 20. They include the 15-PR hardening batch that was open last week, [#219](https://github.com/McIndi/mast3/pull/219) to [#233](https://github.com/McIndi/mast3/pull/233) (among them [#233 Linux: MAST rotates its own login key](https://github.com/McIndi/mast3/pull/233)), and [#251](https://github.com/McIndi/mast3/pull/251), which replaced plugin-specific groups with five managed roles, followed by binding, scope and regrant, and migration fixes in [#253](https://github.com/McIndi/mast3/pull/253) to [#255](https://github.com/McIndi/mast3/pull/255). Testing work landed too: [#256](https://github.com/McIndi/mast3/pull/256) runs web workflows in Firefox and Chromium, [#257](https://github.com/McIndi/mast3/pull/257) runs the DataPower lab's `lab.sh` on Windows with Git Bash, [#252](https://github.com/McIndi/mast3/pull/252) keeps web download tests portable on Windows, [#258](https://github.com/McIndi/mast3/pull/258) separates unit and component tests in CI, and [#259](https://github.com/McIndi/mast3/pull/259) enforces Python test coverage in CI. [#260](https://github.com/McIndi/mast3/pull/260) (worker resilience testing) is open.

> **Why it matters:** In a week of RBAC and authentication-bypass CVEs (Keycloak, AAP, OLMv0), MAST moved to a smaller set of managed roles and merged its hardening batch.

### project-armory, McIndi-owned

On Dec 14, [McIndi/project-armory](https://github.com/McIndi/project-armory) merged [#1](https://github.com/McIndi/project-armory/pull/1), which keeps seed admin passwords out of the Keycloak realm import.

> **Why it matters:** Alongside this week's Keycloak CVEs, a reminder to keep bootstrap credentials out of declarative GitOps manifests.

### mcindi.com, adapt, SIEMatic, McIndi-owned

The site repository published the Dec 14 issue, added the newsletter signup form to issue pages, and on Dec 21 merged [#8](https://github.com/McIndi/mcindi.github.io/pull/8), which corrects claims on the MAST page and describes SIEMatic and Delve. [SIEMatic](https://github.com/McIndi/SIEMatic) updated Django from 6.1.1 to 6.1.4 ([#8](https://github.com/McIndi/SIEMatic/pull/8)), and Dependabot opened Python dependency updates on [adapt](https://github.com/McIndi/adapt) (#41 to #43). Other public McIndi repositories (delve, logsieve, trailhead, runit, pki_workbench, project-garrison, catalyst) had no commits this week.

> **Why it matters:** Routine maintenance. Nothing for readers to do.


</div>
</section>

<section class="section-alt" markdown="block">
<div class="container" markdown="block">

## 6. Closer: an open question, and what we're tracking next

<div class="br-notes" markdown="block">

<div class="br-label">Open question</div>

Between stolen GitHub tokens reaching Redis's APT signing environment, Keycloak's brokered-login account takeover, and AAP's upgrade role-collision bug, how confident are you that a single compromised CI token or identity-broker flow cannot silently grant admin rights or sign an artifact in your environment?

</div>

<div class="br-label">Tracking next</div>

- Red Hat errata and fixed operator channel versions for the OpenShift OLMv0, AAP gateway (CVE-2026-151697) and Linux "Dirty Wrap" (CVE-2026-145930) advisories.

- Follow-up reports from Redis on its GitHub token breach and from HashiCorp on HCSEC-2026-64.

- NIST's revised PQC deprecation timeline and Let's Encrypt's production ML-DSA account keys.

- The March 15, 2027 browser cutoff for P-256 CA keys, and Merkle Tree Certificate testing with Magnolia and DigiCert.

- MAST's open worker resilience PR (#260, McIndi-owned).


</div>
</section>

</div>

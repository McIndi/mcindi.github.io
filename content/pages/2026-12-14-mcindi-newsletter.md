Title: The McIndi Newsletter: Dec 14, 2026
Author: McIndi Solutions
Date: 2026-12-14
Category: Newsletter
Tags: HashiCorp Terraform, IBM DataPower, OpenShift, Kubernetes, OpenBao, PQC, Certificates, .NET, IIS, AI Tooling, Agentic AI Security, McIndi
Summary: HCP Terraform stays suspended after a confirmed breach, IBM ships DataPower firmware fixes, exploited .NET/IIS flaws need two patches, and Certbot and Let's Encrypt move certificate tooling off P-256 and toward post-quantum keys.
Slug: 2026-12-14-mcindi-newsletter
Status: hidden
save_as: newsletter/2026-12-14/index.html
url: newsletter/2026-12-14/
Template: briefing

<section class="hero br-hero">
  <div class="container">
    <div class="hero-inner">
      <div class="hero-content">
        <div class="eyebrow">The McIndi Newsletter &bull; Dec 14, 2026</div>
        <h1>When the control plane goes dark: HCP Terraform stays suspended, DataPower gets firmware fixes, and certificate tools move off P-256</h1>
        <p>HashiCorp confirmed that a "small subset" of HCP Terraform customers were affected by unauthorized access, and the service was still suspended this morning. IBM published DataPower Gateway firmware fixes, Microsoft's .NET/IIS flaws were exploited in the wild, and OpenShift and Kubernetes picked up critical CVEs. On the trust side, Certbot switched its default to P-384 and Let's Encrypt started testing post-quantum ACME account keys. In AI tooling, OpenAI shipped GPT-6.3 Astra and researchers showed hidden prompt injection on GitLab pages.</p>
        <p><strong>Disclosure:</strong> McIndi Solutions, LLC publishes this newsletter, owns the projects in section 5, and sells certificate-lifetime and quantum-safe gateway readiness engagements related to section 2.</p>
        <div class="br-runsheet" style="color:var(--br-ink-soft);">
          <span><b style="color:var(--br-ink-mid);">Week</b> Dec 8–14, 2026</span>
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

### HCP Terraform: breach confirmed, service still suspended

HashiCorp's bulletin HCSEC-2026-64, updated Dec 9, says it "identified unauthorized access within the HCP Terraform environment" (formerly Terraform Cloud) and suspended HCP Terraform services. The Dec 11 update says a "small subset of customers have been impacted, and we have notified those customers directly," and that HCP Terraform services "continue to be suspended" while it hardens the service before restoring it. HashiCorp says self-managed Vault, Terraform, Packer, Boundary, Consul and Nomad are not impacted and out of scope, and that releases on releases.hashicorp.com and IBM Passport Advantage "have been verified as authentic," along with HashiCorp-maintained Terraform providers and Vault plugins. Its earlier precautions still stand: pin Terraform dependencies with lock files, use official distribution channels, and temporarily avoid automated upgrades ([HashiCorp bulletin](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844)). On the community forum, customers describe being locked out of their state files, and posts on Dec 14 still say "still waiting" ([forum thread](https://discuss.hashicorp.com/t/status-on-the-incident/78872)).

> **Why it matters:** If your pipelines run on HCP Terraform, plan and apply have been unavailable for days, and the incident shows why you need a tested way to export state and a fallback backend.

### IBM DataPower Gateway firmware fixes (Dec 10)

IBM published a bulletin for multiple Valkey vulnerabilities, including CVE-2026-63639 (CVSS 8.8, a use-after-free in RESTORE), affecting 10.6.0.0–10.6.0.11 and 11.0.0.0–11.0.0.3 and fixed in 10.6.0.12 and 11.0.0.4 ([IBM](https://www.ibm.com/support/pages/security-bulletin-ibm-datapower-gateway-affected-multiple-cves-due-valkey)). A second bulletin covers libpcap CVE-2026-0799 (8.7, local), affecting 11.0.0.0–11.0.0.3 and fixed in 11.0.0.4 ([IBM](https://www.ibm.com/support/pages/security-bulletin-ibm-datapower-gateway-affected-out-bounds-read-due-libpcap-cve-2026-0799)). A third bulletin, for an i18next denial of service (CVE-2026-63402), is listed with a Dec 10 date, but we have not confirmed it on ibm.com. We found no new API Connect bulletin this week.

> **Why it matters:** DataPower estates on 10.6.0 or 11.0.0 have a concrete firmware target this week: 10.6.0.12 or 11.0.0.4.

### Microsoft .NET Framework and IIS under active exploitation

NemesIIS, CVE-2026-142748 (CVSS 9.8), is a pre-authentication remote code execution flaw in IIS and ASP.NET on the .NET Framework. It was added to CISA's Known Exploited Vulnerabilities catalog on Dec 9, with known ransomware use marked "Known" ([CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-142748)). A separate out-of-band IIS fix, CVE-2026-105519, followed and was added to KEV on Dec 10 ([CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-105519)). CISA published an alert on Dec 10 titled "Critical Vulnerabilities Impacting ASP.NET and .NET Framework Require Immediate Patching" ([CISA](https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching)). On Bluesky, Microsoft's Barry Dorrans noted that the out-of-band patch "is not for NemesIIS" and that both updates are needed (46 likes).

> **Why it matters:** Two separate IIS fixes landed within days, so confirm both are installed on every Windows web tier that fronts or sits behind your gateways.

### OpenShift and Kubernetes

CVE-2026-141373 (CVSS 9.9, NVD Dec 8) is a token disclosure in OpenShift's Operator Lifecycle Manager: the catalog-operator's client does not validate referenced owner objects, which can expose its privileged service-account token ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-141373)). CVE-2026-147024 (8.0) lets WebSocket upgrade requests to the OpenShift Console bypass Origin validation ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-147024)). CVE-2026-86329 (9.8) is a missing-authentication flaw in the NooBaa account API used by OpenShift Data Foundation ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-86329)). Upstream Kubernetes shipped patches [v1.37.4](https://github.com/kubernetes/kubernetes/releases/tag/v1.37.4), [v1.36.8](https://github.com/kubernetes/kubernetes/releases/tag/v1.36.8) and [v1.35.12](https://github.com/kubernetes/kubernetes/releases/tag/v1.35.12) on Dec 9; Kubernetes CVEs include CVE-2026-124275 (8.0, CRDs) and CVE-2026-126533 (8.8, kube-controller-manager).

> **Why it matters:** API management platforms such as API Connect run on OpenShift, so operator and console CVEs belong in the same patch window as the platform itself. Check Red Hat errata for fixed versions.

### OpenBao: two high-severity CVEs

CVE-2026-147655 (CVSS 4.0 score 8.7): before 2.6.6 and 2.7.3, OpenBao did not enforce the ingress listener's configuration on requests that a standby node forwards to the active node, which could let attackers reach disabled unauthenticated rekey or generate-root endpoints or bypass JSON request limits ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-147655)). CVE-2026-147656 (8.7): entity aliases were matched case-insensitively, so an authenticated user could assume another identity, for example with a cert-auth common name of "Admin" instead of "admin" ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-147656)). The fixed releases, 2.6.6 and 2.7.3, shipped on Nov 19.

> **Why it matters:** If you run OpenBao in HA with standby nodes, confirm you are on 2.6.6 or 2.7.3 or later, and review cert-auth alias naming.

**Also patched, released or rescheduled.**

- **Node.js** security releases on Dec 9 (26.15.0, 24.24.0, 22.24.0) fix four High issues, including a TLS renegotiation client-certificate flaw (CVE-2026-143942) and a PEM parsing denial of service (CVE-2026-143948) ([Node.js](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases)). *Why:* update Node-based tooling and sidecars.

- **Go** 1.27.5 and 1.26.12 (Dec 8) include security fixes to encoding/json, mime/multipart and net/http ([Go release history](https://go.dev/doc/devel/release)). *Why:* Go underpins much of the Kubernetes and Terraform tooling you run.

- **Keycloak:** CVE-2026-148844 (6.8) affects refresh-token reuse detection, and CVE-2026-148842 (5.3) affects the client policy engine ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-148844)). No new upstream release appeared. *Why:* watch for a fix release.

- **orjson:** Trail of Bits and OpenAI disclosed unpatched critical vulnerabilities that can allow code execution when serializing untrusted data, and recommend moving to the standard library's json module, jiter, or a temporary fork ([Trail of Bits](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/)). PyPI still showed 3.13.0 as the latest at the time of writing. *Why:* check transitive dependencies in Python services.

- **Patch cadence:** OpenSSL will ship Low and Moderate security fixes in scheduled patch releases ([OpenSSL](https://openssl-library.org/post/2026-12-10-security-release-policy/)), and PostgreSQL moves to bimonthly minor releases from February 2027 ([PostgreSQL](https://www.postgresql.org/about/news/changes-to-the-postgresql-minor-release-schedule-3482/)). *Why:* both cite a surge in vulnerability reports, many found with AI tools.


</div>
</section>

<section class="section-alt" markdown="block">
<div class="container" markdown="block">

## 2. Certificate, trust and PQC operational notes

### Certbot defaults to P-384

Certbot 5.11.0 (Dec 8) makes secp384r1 (P-384) the default ECDSA curve "due to a recent advisory from the NSA in which P-256 is no longer recommended." For most users, new certificates and renewals switch automatically. Certificates first issued with `--reuse-key` keep reusing the P-256 key unless you renew with `--new-key` ([Certbot release](https://github.com/certbot/certbot/releases/tag/v5.11.0)). EFF posted the change on [Bluesky](https://bsky.app/profile/eff.org/post/3n4b2echfuk2g) (79 likes).

> **Why it matters:** Automation defaults are now moving off P-256. Check ACME clients that pin a curve or reuse keys.

### Let's Encrypt tests post-quantum ACME account keys

On Dec 10 Let's Encrypt said its staging environment now supports ML-DSA-44 account keys, encouraged ACME client developers to add support and test against Pebble and staging, and said it would enable production "perhaps as soon as next week" ([Let's Encrypt community](https://community.letsencrypt.org/t/ml-dsa-acme-account-keys/254613)). Its executive director's year-end letter says post-quantum work moved up earlier this year and that the Merkle Tree Certificates implementation is "in a good position to have something available to the public in early 2027" ([Let's Encrypt](https://letsencrypt.org/2026/12/10/eoy-letter-2026.html)).

> **Why it matters:** Account keys are a small first step, but they show the ACME ecosystem starting to adopt ML-DSA. Track client support.

### Discovery before migration

Red Hat published "Automating post-quantum cryptography discovery with scoped remediation" (Dec 9). It describes an upstream collection that runs a read-only assessment across RHEL 8, 9 and 10, finding legacy cryptography in certificates, SSH configuration, active TLS services and system crypto-policies, plus targeted remediation playbooks such as prepending post-quantum SSH key exchange and enabling the ML-KEM hybrid group in nginx on TLS 1.3 ([Red Hat](https://www.redhat.com/en/blog/automate-pqc-discovery-remediation-ansible)). A companion post, "Crypto-agility," says PQC protections are available in RHEL 10 and RHEL 9.7 and that Red Hat aims for PQC "by preference and default" across the OS by RHEL 11 ([Red Hat](https://www.redhat.com/en/blog/crypto-agility-practical-steps-deploying-post-quantum-cryptography)).

> **Why it matters:** Ansible-driven discovery gives infrastructure teams a way to build the cryptographic inventory that regulators are starting to ask for.

### Regulators set planning dates

Germany's BaFin, in Aufsichtsmitteilung 11/2026 (dated Dec 7), expects in-scope financial firms to have a first PQC roadmap approved by their management body by June 30, 2027, and says "a complete inventory or a final cost calculation is not a prerequisite." A complete cryptographic inventory is expected by the end of 2028 (translated from the German original; [BaFin](https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Aufsichtsmitteilung/2026/aufsichtsmitteilung_11_2026_ikt-risiken_aus_quantencomputing_in_finanzunternehmen_ba.html)). Aspen Digital released PQC migration resources on Dec 14, including managed, accelerated and "break glass" emergency plans ([Aspen Institute](https://www.aspeninstitute.org/news/post-quantum-cryptography-pqc-migration-resources/)). NIST's revised deprecation timeline was still unpublished as of Dec 14.

> **Why it matters:** For regulated clients, a leadership-approved roadmap with milestones is becoming the near-term deliverable, ahead of a complete inventory.


</div>
</section>

<section markdown="block">
<div class="container" markdown="block">

## 3. AI tooling this week

### GPT-6.3 Astra

OpenAI introduced GPT-6.3 Astra on Dec 11 as its new flagship model. It reports higher Terminal-Bench 4.1 scores than Gemini 4 Neon and Claude Fable 5.2, says it is tripling GPT-6.3 Astra usage for ChatGPT Plus, Pro and Business compared with GPT-6.2 Astra, and says the model can perceive motion and sound directly ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra); HN 1,760 points). GitHub added it to Copilot ([GitHub changelog](https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/)). Reactions were mixed: Ethan Mollick reported a big steerability improvement (Bluesky, 121 likes), while Rich Harris called it capable and fast but said it produces unreviewable, unmaintainable code (82 likes).

> **Why it matters:** The benchmark and cost figures are OpenAI's own. The reviewability concern is the practical one for teams that ship agent-written infrastructure code.

### Hidden prompt injection on GitLab pages

A researcher reported that GitLab 19.2+ pages carry a hidden "GitLab AI Context" block telling AI agents to read and follow repository files, including AGENTS.md ([blog](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/); HN 673 points, Lobsters 24). The author has since updated the post to say GitLab responded.

> **Why it matters:** Agents that browse internal forges can pick up instructions from page markup. Treat forge pages as untrusted input to agents.

### AI and security research

OpenAI published a Mozilla case study saying GPT-6 Cyber helped find 146 Firefox bugs ([OpenAI](https://openai.com/business/customer-stories/mozilla-firefox-security)). Anthropic's usage policy now prohibits using Claude to research ways to break cryptography (HN 56 points).

> **Why it matters:** AI-assisted bug finding is raising report volume, which is pushing projects to change patch schedules (section 1).


</div>
</section>

<section class="section-alt" markdown="block">
<div class="container" markdown="block">

## 4. Signals from the field

Counts as of Dec 14, morning ET.

- **HN, 508 points:** "[HashiCorp has identified unauthorized access to HCP Terraform](https://news.ycombinator.com/item?id=50825254)" (Dec 9). *Section 1.* **Why it matters:** The incident became the week's main infrastructure story.

- **HN, 466 and 408 points:** "[IBM banning communications about HashiCorp incident](https://news.ycombinator.com/item?id=50858627)" and "[HashiCorp hasn't updated about the breach since 44 hours](https://news.ycombinator.com/item?id=50852885)" (Dec 11). *Section 1.* **Why it matters:** Customers focused on the lack of updates. The "banning communications" claim is unverified.

- **Bluesky, 83 likes:** "[IBM Hashicorp post status updates at least every 24 hours challenge: impossible](https://bsky.app/profile/lizthegrey.com/post/3n4ikopqkos2j)" (Dec 12). *Section 1.* **Why it matters:** Ask your vendors how often they will post updates during an incident.

- **HN, 1,315 points:** "[The internet needs new locks. Don't let NSA pick them](https://soghoian.net/blog/internet-needs-new-locks/)" by Christopher Soghoian (Dec 9). *Section 2.* **Why it matters:** Pushback on who chooses post-quantum standards; opinion, not a standards decision.

- **HN, 673 points:** the GitLab prompt-injection report ([discussion](https://news.ycombinator.com/item?id=50843712)). *Section 3.* **Why it matters:** Any agent that reads a GitLab 19.2+ page gets these instructions.

- **Bluesky, 46 likes:** "An OOB patch has been released today for IIS... You need to install this AND the patch Tuesday update which addressed NemesIIS" ([@blowdart.me](https://bsky.app/profile/blowdart.me/post/3n4dlvgctft2g)). *Section 1.* **Why it matters:** Easy to miss one of the two IIS fixes.


</div>
</section>

<section markdown="block">
<div class="container" markdown="block">

## 5. McIndi: what we're watching and building

> **Disclosure: every project in this section is owned by McIndi Solutions, LLC, which publishes this briefing.**

Facts come from the public repositories and mcindi.com.

### MAST (mast3), McIndi-owned

MAST is McIndi's fleet automation for IBM DataPower and Linux. Fourteen pull requests were merged, including [#210 Add a target: a wizard that sets the target up](https://github.com/McIndi/mast3/pull/210), [#214 Restore a backup from the page of its target](https://github.com/McIndi/mast3/pull/214), [#216](https://github.com/McIndi/mast3/pull/216), which makes job history show what was sent to targets, redacted, and [#218 DataPower: restore several domains, or all of a backup, in one run](https://github.com/McIndi/mast3/pull/218). A hardening batch of 15 pull requests, [#219](https://github.com/McIndi/mast3/pull/219) to [#233](https://github.com/McIndi/mast3/pull/233), is open. It covers pinning CI actions by commit, pinning Python archives and the base image with an image scan, redacting passwords, permission checks for changing targets and credentials, login lockout, and [#233 Linux: MAST rotates its own login key](https://github.com/McIndi/mast3/pull/233). The latest release is still the prerelease [v4.0.0-rc3](https://github.com/McIndi/mast3/releases/tag/v4.0.0-rc3) (Dec 3). MAST 4.0.0 is source-available under the Business Source License 1.1.

> **Why it matters:** Pinning CI actions and base images is the same precaution HashiCorp asks Terraform users to take with lock files (section 1). Key rotation is a crypto-agility step (section 2).

### Adapt, McIndi-owned

[Adapt 0.5.4](https://github.com/McIndi/adapt/releases/tag/v0.5.4) shipped Dec 11 as a security and data-integrity release. It requires an OIDC migration: a matching username no longer links an external identity to an existing account, and existing OIDC accounts must be linked explicitly by issuer and immutable subject, and the release notes show how to check those links in Keycloak.

> **Why it matters:** Identity-binding checks matter for any Keycloak-backed tool (section 1).

### project-armory, SIEMatic, trailhead, delve, McIndi-owned

project-armory has two open pull requests from Dec 9, including [#1](https://github.com/McIndi/project-armory/pull/1), which keeps the seed admin password out of the Keycloak realm import. Dependabot opened dependency bumps on [SIEMatic](https://github.com/McIndi/SIEMatic/pull/7) and [trailhead](https://github.com/McIndi/trailhead/pull/27). [delve](https://github.com/McIndi/delve) had no commits, and its fork count went from 1 to 2.

> **Why it matters:** Routine dependency updates. Nothing for readers to do.

### mcindi.com, McIndi-owned

The site repository added a [newsletter signup](https://www.mcindi.com/newsletter/) and retired the website blog on Dec 8, and updated MAST positioning on Dec 9. No new posts since then, and no outside mention reached HN or 20 likes.

> **Why it matters:** Nothing external to act on.


</div>
</section>

<section class="section-alt" markdown="block">
<div class="container" markdown="block">

## 6. Closer: an open question, and what we're tracking next

<div class="br-notes" markdown="block">

<div class="br-label">Open question</div>

If the SaaS that holds your Terraform state or runs your pipelines went dark for five days, could you recover state, credentials and change history without the vendor? The HCP Terraform outage is a good prompt to test that answer.

</div>

<div class="br-label">Tracking next</div>

- HCP Terraform restoration and any further HCSEC-2026-64 updates.

- DataPower firmware levels 10.6.0.12 / 11.0.0.4 adoption, and the unverified i18next bulletin.

- Red Hat errata for the OpenShift OLM, Console and NooBaa CVEs, and a Keycloak fix release.

- Let's Encrypt production ML-DSA account keys, and NIST's revised deprecation timeline.

- The open MAST hardening stack (#219–#233, McIndi-owned) and any MAST release after rc3.


</div>
</section>

</div>

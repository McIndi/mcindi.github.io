Title: MAST - Fleet Automation for IBM DataPower and Linux
Slug: mast
Template: product
Status: hidden
Summary: Run, schedule, and audit operations across IBM DataPower appliances and Linux hosts with MAST, an extensible fleet automation platform.
save_as: software/mast/index.html
url: software/mast/

<section class="hero">
  <div class="container">
    <div class="hero-inner">
      <div class="hero-content">
        <div class="eyebrow">Fleet Automation &bull; Source Available</div>
        <h1>MAST</h1>
        <p class="subtitle" style="color:#94a3b8;font-size:1.05rem;font-weight:500;margin-bottom:.25rem;">McIndi&rsquo;s Automated Solutions Tool</p>
        <p>Fleet automation for IBM DataPower and Linux. Run, schedule, and audit jobs across appliances and hosts from one place.</p>
        <div class="cta-row">
          <a class="btn btn-primary" href="mailto:sales@mcindi.com?subject=MAST%20Support%20Inquiry">Request Support Quote</a>
          <a class="btn btn-ghost" href="https://github.com/mcindi/mast3" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-box">
          <span class="stat-num">300+</span>
          <span class="stat-label">Appliances under management</span>
        </div>
        <div class="stat-box">
          <span class="stat-num">20+</span>
          <span class="stat-label">Years of DataPower expertise</span>
        </div>
        <div class="stat-box">
          <span class="stat-num">BSL 1.1</span>
          <span class="stat-label">MAST 4 license</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section>
  <div class="container">
    <div class="section-head">
      <h2>What MAST Automates</h2>
      <p>DataPower and Linux support ship as plugins. Both use the same controls for running and tracking fleet jobs.</p>
    </div>
    <div class="grid">
      <article class="card">
        <span class="badge">Fleet Operations</span>
        <h3>Run, Schedule &amp; Audit Jobs</h3>
        <p>Group targets into fleets, run jobs from the CLI or web UI, schedule recurring work, and track activity in the audit log.</p>
      </article>
      <article class="card">
        <span class="badge">Bundled Plugin</span>
        <h3>IBM DataPower</h3>
        <p>Back up appliances, take checkpoints, deploy and promote configuration, and manage domains. Inventory certificates and TLS settings to spot expiry and prepare for crypto changes.</p>
      </article>
      <article class="card">
        <span class="badge">Bundled Plugin</span>
        <h3>Linux</h3>
        <p>Manage files, users, packages, services, and firewalls across Linux hosts. Run backups and deployments, and search indexed host inventory.</p>
      </article>
      <article class="card">
        <span class="badge">Extensibility</span>
        <h3>Add Other Target Types</h3>
        <p>Build plugins to bring other systems and commands into MAST. The bundled plugins are starting points, not limits on what you can extend.</p>
        <a href="https://github.com/McIndi/mast3/blob/main/mast/_home/contrib/templates/plugins.md">Plugin author&rsquo;s guide</a>
      </article>
    </div>
  </div>
</section>

<section class="section-alt">
  <div class="container">
    <div class="section-head">
      <h2>Who Uses MAST</h2>
      <p>Built for teams running repeatable operations across appliances and servers.</p>
    </div>
    <div class="grid">
      <article class="card">
        <h3>DataPower Administrators</h3>
        <p>Standardize repeatable appliance operations. MAST has run in large financial services and healthcare DataPower estates for over a decade.</p>
      </article>
      <article class="card">
        <h3>Platform Engineering Teams</h3>
        <p>Use the same job controls for DataPower and Linux, from interactive troubleshooting to scheduled maintenance and CI/CD pipelines.</p>
      </article>
      <article class="card">
        <h3>Compliance &amp; Audit Teams</h3>
        <p>Use the audit trail to review fleet activity, and certificate inventory to identify expiring certificates before they disrupt service.</p>
      </article>
    </div>
  </div>
</section>

<section>
  <div class="container">
    <div class="section-head">
      <h2>Works Well With</h2>
      <p>MAST manages the estate. Here is where the data and certificates it produces can go.</p>
    </div>
    <div class="grid">
      <article class="card">
        <h3>SIEMatic &amp; Delve</h3>
        <p>Send DataPower events somewhere useful. <a href="/software/siematic/">SIEMatic</a> and <a href="/software/delve/">Delve</a> both ingest, search, and alert on the security events and config-drift records your appliances produce.</p>
      </article>
      <article class="card">
        <span class="badge">GPLv3 &bull; Dev Preview</span>
        <h3>PKI Workbench</h3>
        <p>DataPower front-side handlers need certs too. Issue and rotate them from a private CA you operate instead of hand-rolled OpenSSL scripts.</p>
        <a class="btn btn-ghost" href="/software/pki-workbench/">Learn More &rarr;</a>
      </article>
      <article class="card">
        <span class="badge">Ansible &bull; DevOps</span>
        <h3>Ansible Dev Sandbox</h3>
        <p>MAST already integrates with Ansible and CI/CD. Test the roles that drive it in a container-isolated, CI-ready harness before they touch a real appliance estate.</p>
        <a class="btn btn-ghost" href="/software/ansible-dev-sandbox/">Learn More &rarr;</a>
      </article>
    </div>
  </div>
</section>

<section id="contact">
  <div class="container">
    <div class="card">
      <h3>Licensing &amp; Support</h3>
      <p>MAST 4 is source-available under the <a href="https://github.com/McIndi/mast3/blob/main/LICENSE">Business Source License 1.1</a>, with an Additional Use Grant. MAST 3.x remains under GPLv3.</p>
      <p>Contact McIndi for commercial licensing. Paid support is separate, with options for SLA-backed maintenance, feature development, and implementation assistance.</p>
      <div class="cta-row">
        <a class="btn btn-primary" href="mailto:sales@mcindi.com?subject=MAST%20Licensing%20Inquiry">Ask About Licensing</a>
        <a class="btn btn-ghost" href="mailto:sales@mcindi.com?subject=MAST%20Support%20Inquiry">Request a Support Quote</a>
        <a class="btn btn-ghost" href="https://github.com/mcindi/mast3" target="_blank" rel="noopener noreferrer">View on GitHub</a>
        <a class="btn btn-ghost" href="/#software">&larr; All Software</a>
      </div>
    </div>
  </div>
</section>

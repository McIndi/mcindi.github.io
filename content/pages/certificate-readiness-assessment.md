Title: Certificate and TLS Readiness Assessment
Slug: certificate-readiness-assessment
Template: service
Status: hidden
Summary: A 5-day assessment, $7,500 fixed price. We list your certificates and TLS settings and deliver a PDF report, a spreadsheet, a CSV, a CBOM and a 30-minute readout.
save_as: services/certificate-readiness-assessment/index.html
url: services/certificate-readiness-assessment/

<section class="hero">
  <div class="container">
    <div class="hero-inner">
      <div class="hero-content">
        <div class="eyebrow">5 days &bull; $7,500 fixed price &bull; Read-only</div>
        <h1>Do you know which certificates expire first?</h1>
        <p>In 5 days we list every certificate on the addresses you give us, read the certificates stored on your DataPower and Linux systems if you have them, and tell you what to renew first. The price is fixed: $7,500.</p>
        <div class="cta-row">
          <a class="btn btn-primary" href="mailto:sales@mcindi.com?subject=Certificate%20readiness%20assessment">Ask about the assessment</a>
          <a class="btn btn-ghost" href="/#offers">&larr; All engagements</a>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-box">
          <span class="stat-num">5 days</span>
          <span class="stat-label">From kickoff to readout</span>
        </div>
        <div class="stat-box">
          <span class="stat-num">$7,500</span>
          <span class="stat-label">Fixed price for the 5 days</span>
        </div>
        <div class="stat-box">
          <span class="stat-num">Day 5</span>
          <span class="stat-label">Your data deleted, confirmed in writing</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section>
  <div class="container">
    <div class="section-head">
      <h2>The problem, and why now</h2>
      <p>Most teams cannot list every certificate on their gateways and servers, or say which ones are due first.</p>
    </div>
    <div class="grid">
      <article class="card">
        <span class="badge">The problem</span>
        <h3>Nobody has the full list</h3>
        <p>An audit or a regulator asks for a cryptographic inventory. Expired certificates cause outages across gateways, Linux hosts and load balancers. Auditors and regulators now ask what cryptography your systems use and when it expires.</p>
      </article>
      <article class="card">
        <span class="badge">Shorter lifetimes</span>
        <h3>Renewals come faster</h3>
        <p>Public certificate lifetimes are shrinking under CA/Browser Forum ballot SC-081v3: 200 days since 15 March 2026, 100 days from 15 March 2027, 47 days from 15 March 2029. Shorter lifetimes mean more renewals, so an unlisted certificate expires sooner.</p>
      </article>
      <article class="card">
        <span class="badge">Quantum readiness</span>
        <h3>The first question is the inventory</h3>
        <p>NIST IR 8547 (final, October 2026) deprecates quantum-vulnerable cryptography after 2030 and disallows it after 2035. That covers RSA, ECDSA and EdDSA signatures, and RSA, elliptic-curve and finite-field Diffie-Hellman key establishment, at every key size. You cannot plan that move for certificates you have not listed.</p>
      </article>
    </div>
  </div>
</section>

<section class="section-alt">
  <div class="container">
    <div class="section-head">
      <h2>What we do in 5 days</h2>
      <p>The work is read-only. We change nothing on your systems. We use <a href="https://github.com/McIndi/mast3" target="_blank" rel="noopener noreferrer">MAST</a>, McIndi's fleet automation and certificate inventory tool, to scan the TLS endpoints and read stored certificates.</p>
    </div>
    <div class="grid">
      <article class="card">
        <span class="badge">Scan</span>
        <h3>The TLS endpoints you give us</h3>
        <p>We scan the addresses and ports on your list from a scan host that can reach only those ports.</p>
      </article>
      <article class="card">
        <span class="badge">Read</span>
        <h3>Stored certificates</h3>
        <p>If you give us read-only access, we also read the certificates stored on your DataPower and Linux systems, if you have them.</p>
      </article>
      <article class="card">
        <span class="badge">Rank</span>
        <h3>What to renew first</h3>
        <p>We rank the findings and set the renewal order, so your team knows where to start.</p>
      </article>
    </div>
    <div class="card card-spaced">
      <h3>For each host and port we record</h3>
      <ul>
        <li>Which TLS versions it accepts, from 1.0 to 1.3.</li>
        <li>Every cipher suite it accepts, and the one it agrees on.</li>
        <li>The key exchange group it agrees on, and whether it accepts a hybrid post-quantum key exchange group, such as X25519MLKEM768, when the client offers one.</li>
        <li>The certificate chain: signature algorithm, key type and key size.</li>
        <li>Two PQC fields for each endpoint. Key exchange: classical only, hybrid, or ML-KEM only. Certificate: classical, or post-quantum (key and signature use ML-DSA or SLH-DSA).</li>
      </ul>
      <p>NIST IR 8547 (final, October 2026) deprecates quantum-vulnerable cryptography after 2030 and disallows it after 2035. That covers RSA, ECDSA and EdDSA signatures, and RSA, elliptic-curve and finite-field Diffie-Hellman key establishment, at every key size. For each endpoint, the report says which of these applies to its key exchange and to its certificate key and signature.</p>
    </div>
  </div>
</section>

<section>
  <div class="container">
    <div class="section-head">
      <h2>What you get</h2>
    </div>
    <div class="grid grid-2">
      <article class="card">
        <h3>Deliverables</h3>
        <ul>
          <li>A PDF report with ranked findings and the order to renew.</li>
          <li>A CSV of every certificate we found.</li>
          <li>A spreadsheet in XLSX and CSV with one row per host and port: TLS versions, accepted cipher suites, agreed suite and group, hybrid accepted, certificate signature and key, the two PQC fields and the dates that apply.</li>
          <li>A CycloneDX CBOM (cryptographic bill of materials).</li>
          <li>A 30-minute readout of the results with your team.</li>
        </ul>
      </article>
      <article class="card">
        <h3>Written for the person who runs the systems</h3>
        <p>The report is written for the person who runs the systems, not for a security team.</p>
      </article>
    </div>
  </div>
</section>

<section class="section-alt">
  <div class="container">
    <div class="section-head">
      <h2>What we need from you</h2>
    </div>
    <div class="grid grid-2">
      <article class="card">
        <ul>
          <li>A list of addresses and ports, and a scan host that can reach only those ports.</li>
          <li>Optional read-only users on DataPower and Linux, for the stored certificates.</li>
          <li>One technical contact.</li>
        </ul>
      </article>
      <article class="card">
        <h3>Your keys stay yours</h3>
        <p>We keep no keys or passwords. We delete your data on day 5 and confirm it in writing.</p>
      </article>
    </div>
  </div>
</section>

<section>
  <div class="container">
    <div class="section-head">
      <h2>What is not included</h2>
    </div>
    <div class="card">
      <ul>
        <li>Fixes and renewals.</li>
        <li>ML-DSA TLS on DataPower 11.0.0.3 (certificates load, but handshakes with them fail).</li>
        <li>Second SNI names on one port.</li>
        <li>Application code.</li>
        <li>HSM keys.</li>
      </ul>
    </div>
  </div>
</section>

<section class="section-alt">
  <div class="container">
    <div class="section-head">
      <h2>Terms</h2>
    </div>
    <div class="card">
      <p>$7,500, fixed price, for the 5 days. 50% at signing, due in 15 days. 50% on completion. Done means every port is scanned or named unreachable, every stored certificate is listed, the files are delivered, the readout is held and the deletion is confirmed.</p>
    </div>
  </div>
</section>

<section id="contact">
  <div class="container">
    <div class="card">
      <h3>Want to know what you would find?</h3>
      <p>Email us with a rough count of the addresses and systems you run. We will reply with a start date.</p>
      <div class="cta-row">
        <a class="btn btn-primary" href="mailto:sales@mcindi.com?subject=Certificate%20readiness%20assessment">Email sales@mcindi.com</a>
        <a class="btn btn-ghost" href="/#offers">&larr; All engagements</a>
      </div>
    </div>
  </div>
</section>

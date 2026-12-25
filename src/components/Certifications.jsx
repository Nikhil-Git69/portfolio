import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FilePdf } from '@phosphor-icons/react';
import './Certifications.css';

const VERIFY_URL = 'https://broadwayinfosys.com/certificate-verification-response';

const certifications = [
  {
    id: 'B261106868',
    title: 'MERN Stack',
    issuer: 'Broadway Infosys',
    hours: '135 Hours',
    period: '26 Nov 2025 – 26 Feb 2026',
    pdf: '/certificates/mern-stack-certificate.pdf',
  },
  {
    id: 'B67501000',
    title: 'Flutter Framework Training',
    issuer: 'Broadway Infosys',
    hours: '113 Hours',
    period: '11 May 2025 – 25 Jul 2025',
    pdf: '/certificates/flutter-framework-certificate.pdf',
  },
];

export default function Certifications() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (certNo) => {
    try {
      await navigator.clipboard.writeText(certNo);
      setCopiedId(certNo);
      window.setTimeout(() => {
        setCopiedId((current) => (current === certNo ? null : current));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">03</span>
          <h2 className="section-title">Certifications</h2>
        </div>

        <div className="certs-grid">
          {certifications.map((cert) => (
            <article key={cert.id} className="cert-card">
              <div className="cert-header">
                <span className="cert-issuer">{cert.issuer}</span>
                <span className="cert-hours">{cert.hours}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-period">{cert.period}</p>

              <div className="cert-meta">
                <div className="cert-meta-row">
                  <span className="cert-label">Certificate No.</span>
                  <div className="cert-id-wrap">
                    <code className="cert-id">{cert.id}</code>
                    <button
                      type="button"
                      className="cert-copy"
                      onClick={() => handleCopy(cert.id)}
                      aria-label={`Copy certificate number ${cert.id}`}
                    >
                      {copiedId === cert.id ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="cert-actions">
                <a
                  href={VERIFY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-verify"
                  aria-label={`Verify ${cert.title} certificate ${cert.id} on Broadway Infosys`}
                >
                  <span>Verify</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-view"
                  aria-label={`View ${cert.title} certificate PDF`}
                >
                  <FilePdf size={16} aria-hidden="true" />
                  <span>View</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";
import type { Product } from "@/lib/catalog";

// "Quy trình" steps and before/after sliders under a service page.
export function ServiceSections({ p }: { p: Product }) {
  const process = p.detail?.process;
  const pairs = p.detail?.beforeAfter ?? [];
  return (
    <>
      {process && (
        <section className="section section-service-process overflow-hidden">
          <div className="container text-center">
            <h2 className="service-process__heading heading text-h4 font-bold text-center mb-6">{process.heading}</h2>
            <div className="service-process__grid">
              {process.steps.map((s, i) => (
                <div key={s.title} className="service-process__step">
                  <div className="service-process__num">{String(i + 1).padStart(2, "0")}</div>
                  <h3 className="service-process__title">{s.title}</h3>
                  <p className="service-process__desc">{s.desc}</p>
                </div>
              ))}
            </div>
            <p className="service-process__warranty">{process.warranty}</p>
          </div>
        </section>
      )}
      {pairs.length > 0 && (
        <section className="section section-service-before-after overflow-hidden">
          <div className="container text-center">
            <h2 className="service-ba__heading heading text-h4 font-bold text-center mb-6">Trước &amp; Sau</h2>
            <reveal-on-scroll className="service-ba-grid">
              {pairs.map((b, i) => (
                <before-after key={b.before} className="before-after reveal-item" style={{ "--i": String(i) } as CSSProperties}>
                  <div className="before-after__frame">
                    <div className="before-after__img before-after__before" style={{ backgroundImage: `url('${b.before}')` }}>
                      <span className="before-after__label before-after__label--before">Trước</span>
                    </div>
                    <div className="before-after__img before-after__after" style={{ backgroundImage: `url('${b.after}')` }}>
                      <span className="before-after__label before-after__label--after">Sau</span>
                    </div>
                    <div className="before-after__divider">
                      <div className="before-after__handle">
                        <i className="icon fa-solid fa-chevron-right"></i>
                        <i className="icon fa-solid fa-chevron-right before-after__handle-left"></i>
                      </div>
                    </div>
                    <input type="range" className="before-after__range" min="0" max="100" defaultValue="50" aria-label="Kéo để so sánh trước và sau" />
                  </div>
                </before-after>
              ))}
            </reveal-on-scroll>
          </div>
        </section>
      )}
    </>
  );
}

import { Container } from "@/components/layout/Container";
import { Grid } from "@/components/layout/Grid";
import { SystemLabel } from "@/components/system/SystemLabel";
import { ButtonLink } from "@/components/ui/Button";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/messages";
import { contact } from "@/data/site";

export function Hero({ locale, content }: { locale: Locale; content: Messages["hero"] }) {
  return (
    <section className="hero" data-locale={locale} aria-labelledby="hero-title">
      <Container className="hero-inner">
        <Grid className="hero-metadata">
          <SystemLabel className="build-label">Build 026</SystemLabel>
        </Grid>
        <Grid className="hero-grid">
          <div className="hero-heading">
            <h1 id="hero-title" aria-label={content.headline}>
              <span className="headline-mask" aria-hidden="true"><span>{content.first}</span></span>{" "}
              <span className="headline-mask" aria-hidden="true"><span>{content.second[0]}<span className="headline-mobile-break"><br /></span><span className="headline-desktop-space"> </span>{content.second[1]}<span className="headline-period">.</span></span></span>
            </h1>
          </div>
          <div className="hero-description">
            <p>{content.description[0]}<br />{content.description[1]}</p>
          </div>
          <div className="hero-status"><StatusIndicator label={content.available} /></div>
          <div className="hero-actions">
            <ButtonLink className="hero-primary" href={contact.project}>{content.start} <span aria-hidden="true">→</span></ButtonLink>
            <a className="hero-work-link" href="#selected-work">{content.work}<span aria-hidden="true">↗</span></a>
          </div>
        </Grid>
        <div className="hero-bottom">
          <SystemLabel className="hero-est">{content.established}</SystemLabel>
          <a className="scroll-cue system-label" href="#selected-work">{content.scroll} <span aria-hidden="true">↓</span></a>
        </div>
      </Container>
    </section>
  );
}

import React from "react";
import ParticleText from "./particle-text";
import SpecularButton from "./react-bits/specular-button";
import type { HeaderData } from "../types/portfolio";
import { useLocale } from "../context/locale-context";

interface HeaderProps {
  data?: HeaderData;
}

export const Header = ({ data }: HeaderProps): JSX.Element => {
  const { t, locale } = useLocale();
  const title = data?.title ?? "Reza Salehi";
  const fontFamily =
    locale === "fa"
      ? "Vazirmatn, Raleway, sans-serif"
      : "Raleway, sans-serif";

  return (
    <header id="header">
      <div className="intro">
        <div className="intro-glow intro-glow-one" aria-hidden="true"></div>
        <div className="intro-glow intro-glow-two" aria-hidden="true"></div>
        <div className="overlay">
          <div className="container">
            <div className="row">
              <div className="col-md-10 col-md-offset-1 col-xs-12 intro-text">
                <div className="intro-particle" data-aos="fade-down">
                  <ParticleText
                    key={`${locale}-${title}`}
                    text={title}
                    particleSize={2.2}
                    density={4}
                    color="#ffffff"
                    highlightColor="#5ca9fb"
                    scatter={190}
                    gatherDuration={1600}
                    stagger={420}
                    pointerRepel={42}
                    repelRadius={120}
                    idleDrift={0.8}
                    trigger="mount"
                    fontSize="clamp(2.6rem, 10vw, 6.5rem)"
                    fontWeight={800}
                    fontFamily={fontFamily}
                    glow
                  />
                </div>
                <p
                  className="intro-paragraph"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  {data?.paragraph ?? "Loading"}
                </p>
                <div
                  className="intro-actions"
                  data-aos="fade-up"
                  data-aos-delay="350"
                >
                  <SpecularButton
                    href="#about"
                    size="md"
                    radius={25}
                    textColor="#ffffff"
                    lineColor="#ffffff"
                    baseColor="#5ca9fb"
                    tint="#5ca9fb"
                    tintOpacity={0.28}
                    blur={8}
                    intensity={1.1}
                    autoAnimate
                    className="hero-specular-btn"
                  >
                    {t("header.ctaAbout")}
                  </SpecularButton>
                  <SpecularButton
                    href="#portfolio"
                    size="md"
                    radius={25}
                    textColor="#ffffff"
                    lineColor="#ffffff"
                    baseColor="#3f5bcc"
                    tint="#ffffff"
                    tintOpacity={0.08}
                    blur={6}
                    intensity={1}
                    autoAnimate
                    className="hero-specular-btn hero-specular-btn-outline"
                  >
                    {t("header.ctaProjects")}
                  </SpecularButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

import React from "react";
import type { AboutData } from "../types/portfolio";
import { useLocale } from "../context/locale-context";

interface AboutProps {
  data?: AboutData;
}

const DEFAULT_CAREER_START_YEAR = 2017;

const getYearsOfExperience = (careerStartYear: number): number => {
  const currentYear = new Date().getFullYear();
  return Math.max(1, currentYear - careerStartYear);
};

const formatAboutParagraph = (paragraph: string, years: number): string =>
  paragraph.replace(/\{\{\s*years\s*\}\}/g, String(years));

export const About = ({ data }: AboutProps): JSX.Element => {
  const { t } = useLocale();
  const years = getYearsOfExperience(
    data?.careerStartYear ?? DEFAULT_CAREER_START_YEAR
  );
  const paragraph = data?.paragraph
    ? formatAboutParagraph(data.paragraph, years)
    : "loading...";

  return (
    <div id="about">
      <div className="container">
        <div className="row about-row">
          <div className="col-xs-12 col-md-6">
            <div className="about-text" data-aos="fade-right">
              <h2 data-aos="fade-up">{t("about.title")}</h2>
              <p data-aos="fade-up" data-aos-delay="100">
                {paragraph}
              </p>
            </div>
          </div>
          <div
            className="col-xs-12 col-md-6 about-image-wrap"
            data-aos="fade-left"
            data-aos-delay="150"
          >
            <img
              src="img/sd.jpg"
              className="img-responsive about-image"
              alt="Reza Salehi"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

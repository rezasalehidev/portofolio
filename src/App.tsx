import { useState, useEffect, useMemo } from "react";
import AOS from "aos";
import { Navigation } from "./components/navigation";
import { Header } from "./components/header";
import { About } from "./components/about";
import { Experience } from "./components/experience";
import { Services } from "./components/services";
import { Gallery } from "./components/gallery";
import { OpenSource } from "./components/open-source";
import { Contact } from "./components/contact";
import JsonData from "./data/data.json";
import SmoothScroll from "smooth-scroll";
import "animate.css";
import ProgressBar from "react-progressbar-on-scroll";
import { UseSize } from "./components/useSize";
import type { LandingPageData } from "./types/portfolio";
import { getLocalizedLandingContent } from "./data/content-fa";
import { useLocale } from "./context/locale-context";
import { useTheme } from "./context/theme-context";

export const scroll = new SmoothScroll('a[href*="#"]', {
  speed: 1000,
  speedAsDuration: true,
});

const App = (): JSX.Element => {
  const [landingPageData, setLandingPageData] = useState<LandingPageData>({});
  const { mobile } = UseSize();
  const { locale } = useLocale();
  const { theme } = useTheme();

  useEffect(() => {
    setLandingPageData(JsonData as LandingPageData);
  }, []);

  const localizedData = useMemo(
    () => getLocalizedLandingContent(locale, landingPageData),
    [locale, landingPageData]
  );

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      offset: 80,
      easing: "ease-out-cubic",
      disable: mobile,
    });
    AOS.refreshHard();
  }, [localizedData, mobile, locale, theme]);

  return (
    <div className="app">
      {!mobile && (
        <ProgressBar
          color="#5ca9fb"
          gradient={true}
          height={4}
          gradientColor="#5ca9fb"
        />
      )}
      <Navigation />
      <Header data={localizedData.Header} />
      <About data={localizedData.About} />
      <Experience data={localizedData.Experience} />
      <Services data={localizedData.Services} />
      <Gallery />
      <OpenSource />
      <Contact data={localizedData.Contact} />
    </div>
  );
};

export default App;

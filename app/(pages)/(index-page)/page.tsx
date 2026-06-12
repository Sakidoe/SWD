import HeroSection from './_components/hero/heroMainSection';
import Team from './_components/Team/Team';
import Projects from './_components/Projects/Projects';
import ScrollCompanion from '../_components/Effects/ScrollCompanion';
import styles from './page.module.scss';

export default function Home() {
  return (
    <div className={styles.container}>
      {/* desktop-only star-to-bubble scroll companion */}
      <ScrollCompanion />

      <div id="home">
        <HeroSection />
      </div>

      <div id="team">
        <Team />
      </div>

      <div id="projects">
        <Projects />
      </div>
    </div>
  );
}

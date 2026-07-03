import StatusBar from './components/StatusBar.jsx';
import Hero from './components/Hero.jsx';
import Proficiency from './components/Proficiency.jsx';
import Lab from './components/Lab.jsx';
import TrackRecord from './components/TrackRecord.jsx';
import Transmission from './components/Transmission.jsx';
import Footer from './components/Footer.jsx';

/**
 * Single-page portfolio:
 * Hero → Proficiency → Projects → Track Record → Contact
 */
export default function App() {
  return (
    <>
      <StatusBar />
      <main>
        <Hero />
        <Proficiency />
        <Lab />
        <TrackRecord />
        <Transmission />
      </main>
      <Footer />
    </>
  );
}

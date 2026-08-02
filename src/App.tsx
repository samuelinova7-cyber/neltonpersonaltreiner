/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import VideoHero from './components/VideoHero';
import InfoBar from './components/InfoBar';
import Sobre from './components/Sobre';
import Proposito from './components/Proposito';
import AntesDepois from './components/AntesDepois';
import Reviews from './components/Reviews';
import IronPro from './components/IronPro';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen bg-rich-black text-white">
      <Header />
      <VideoHero />
      <Hero />
      <InfoBar />
      <Sobre />
      <Proposito />
      <AntesDepois />
      <Reviews />
      <IronPro />
      <FAQ />
      <Footer id="footer" />
    </main>
  );
}

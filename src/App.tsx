/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import Classes from './components/Classes';
import Trainers from './components/Trainers';
import Community from './components/Community';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Stats />
        <Features />
        <Classes />
        <Trainers />
        <Community />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}

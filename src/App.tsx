/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import AgentChatWidget from './components/AgentChatWidget';
import AgentLoopSection from './components/AgentLoopSection';
import BuildingBlocksSection from './components/BuildingBlocksSection';
import ComparisonSection from './components/ComparisonSection';
import ExamplesSection from './components/ExamplesSection';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header />
      <main className="flex-1">
        <Hero />
        <ComparisonSection />
        <AgentLoopSection />
        <BuildingBlocksSection />
        <ExamplesSection />
      </main>
      <Footer />
      <AgentChatWidget />
    </div>
  );
}

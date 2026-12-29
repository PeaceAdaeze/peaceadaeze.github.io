/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import { ContentProvider } from './context/ContentContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Expertise from './pages/Expertise';
import Portfolio from './pages/Portfolio';
import KaloneFood from './pages/KaloneFood';
import Purpose from './pages/Purpose';
import BankOfAWoman from './pages/BankOfAWoman';
import Insights from './pages/Insights';
import WorkWithPeace from './pages/WorkWithPeace';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

export default function App() {
  return (
    <ErrorBoundary>
      <ContentProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route index element={<Home />} />
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/expertise" element={<Expertise />} />
              <Route path="/expertise/:division" element={<Expertise />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/kalone-food" element={<KaloneFood />} />
              <Route path="/purpose" element={<Purpose />} />
              <Route path="/bank-of-a-woman" element={<BankOfAWoman />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/work-with-peace" element={<WorkWithPeace />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </ContentProvider>
    </ErrorBoundary>
  );
}

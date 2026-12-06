import React from 'react';
import Navigation from './components/NavigationBar';
import DailyProductivityDashboard from './components/DailyProductivityDashboard';
import Hero from './components/Hero';
import AiFeatureShowcase from './components/AiFeatureShowcase';
import OrbitYou from './components/OrbitYou';
import PillarsShowcase from './components/PillarsShowcase';
import ReminderFeature from './components/ReminderFeature';
import TargetAudience from './components/TargetAudience';
import Reviews from './components/Reviews';
import Pricing from './components/Pricing';
import FoundingMemberSection from './components/FoundingMember';
import AppGalleryShowcase from './components/AppGalleryShowcase';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import EnvelopeSection from './components/Envelops';
import MoneyTypesSection from './components/MoneyTypes';
import ExpensePlannerSection from './components/Expenses';
import PurchaseAuditSection from './components/PurchaseAudit';
import LoanSection from './components/Loans';
import TaskSection from './components/Tasks';
import AISection from './components/AI';
import ProblemSolutionSection from './components/ProblemSolution';

export default function Homepage() {
  return (
    <div>
      <Navigation />
      <ProblemSolutionSection />
      <DailyProductivityDashboard />
      <EnvelopeSection />
      <MoneyTypesSection />
      <ExpensePlannerSection />
      <PurchaseAuditSection />
      <LoanSection />
      <TaskSection />
      <AISection />
      <Pricing />
      <ContactUs />
      <Footer />
    </div>
  );
}

import { useEffect } from 'react';
import { 
  CollegeInfo, 
  EventOverview, 
  FeesAndPrizes, 
  Roadmap, 
  MidnightExperience, 
  GithubSubmission, 
  LostAndFound
} from '../components/EventSections';
import { Domains, FinalCTA } from '../components/Sections';

export default function Event() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24">
      <CollegeInfo />
      <EventOverview />
      <FeesAndPrizes />
      <Domains />
      <Roadmap />
      <MidnightExperience />
      <GithubSubmission />
      <LostAndFound />
      <FinalCTA />
    </main>
  );
}

import { useEffect, useState, type ComponentType } from 'react';
import { fetchLatestReleases, MissionPassed } from '@/features/download';
import { Briefing } from '@/widgets/briefing';
import { Changelog } from '@/widgets/changelog';
import { Community } from '@/widgets/community';
import { Downloads } from '@/widgets/downloads';
import { Faq } from '@/widgets/faq';
import { Footer } from '@/widgets/footer';
import { Gallery } from '@/widgets/gallery';
import { Install } from '@/widgets/install';
import { MainMenu } from '@/widgets/main-menu';
import { Settings } from '@/widgets/settings';
import { Splash } from '@/widgets/splash';
import { Stats } from '@/widgets/stats';
import { detectOs, type Os } from '@/shared/lib/platform';
import { useScreen, type Place } from '@/shared/lib/router';
import { Helper } from '@/shared/ui/Helper';

const SCREENS: Record<Place, ComponentType<{ os: Os }>> = {
  main: MainMenu,
  download: Downloads,
  briefing: Briefing,
  stats: Stats,
  gallery: Gallery,
  install: Install,
  faq: Faq,
  community: Community,
  changelog: Changelog,
  settings: Settings,
};

export function LandingPage() {
  const [splash, setSplash] = useState(true);
  const [os] = useState(detectOs);
  const place = useScreen();
  useEffect(() => fetchLatestReleases(), []);
  if (splash) return <Splash onDone={() => setSplash(false)} />;
  const Current = SCREENS[place];
  return (
    <>
      <main>
        <Current key={place} os={os} />
      </main>
      <Footer />
      <Helper />
      <MissionPassed />
    </>
  );
}

import React, { useEffect, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { pageFromLocation, pagePaths, pushPage } from '../routes/pages';
import type { Page } from '../types/page';
import { styles } from '../styles/appStyles';
import { appliances, goalImages, goals, productImages, rooms } from '../data/content';
import { AssistantButton } from '../components/assistant/AssistantButton';
import { ChatBotSheet } from '../components/assistant/ChatBotSheet';
import {
  DesktopBlog,
  DesktopBudget,
  DesktopChoice,
  DesktopContact,
  DesktopExperience,
  DesktopHeader,
  DesktopHome,
  DesktopNextSteps,
  DesktopPackages,
  DesktopScene,
  DesktopShowroom,
  DesktopSummary,
} from '../views/desktop/DesktopViews';
import {
  BlogPage,
  BudgetPage,
  ChoicePage,
  ContactPage,
  Header,
  HomePage,
  MenuPage,
  NextStepsPage,
  PackagesPage,
  ProfilePage,
  ScenePage,
  ShowroomPage,
  SummaryPage,
} from '../views/mobile/MobileViews';
export default function App() {
  const { width } = useWindowDimensions();
  const [page, setPage] = useState<Page>(() => pageFromLocation());
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('Kitchen');
  const [selectedAppliance, setSelectedAppliance] = useState('Washer & Dryer');
  const [selectedGoal, setSelectedGoal] = useState('Energy Efficiency');
  const [selectedBudget, setSelectedBudget] = useState('Medium\n$2,500 - $9,999');
  const [selectedAutomation, setSelectedAutomation] = useState('Basic\nmanual + simple triggers');

  useEffect(() => {
    const current = pageFromLocation();
    window.history.replaceState({ page: current }, '', pagePaths[current]);

    function handlePopState() {
      setPage(pageFromLocation());
      setChatOpen(false);
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function go(next: Page) {
    pushPage(next);
    setPage(next);
    setChatOpen(false);
  }

  function back() {
    window.history.back();
  }

  const canGoBack = page !== 'home';
  const isDesktop = width >= 900;
  const mobileScale = Math.max(1, width / 277);

  const content = (
    <>
      {page === 'home' && <HomePage onGo={go} />}
      {page === 'rooms' && (
        <ChoicePage
          title="Select Room Style"
          items={rooms}
          selected={selectedRoom}
          onSelect={setSelectedRoom}
          next={() => go('appliances')}
          columns={2}
          visual="room"
        />
      )}
      {page === 'appliances' && (
        <ChoicePage
          title="Which LG AI appliances are you interested in?"
          items={appliances}
          selected={selectedAppliance}
          onSelect={setSelectedAppliance}
          next={() => go('goals')}
          columns={3}
          visual="appliance"
        />
      )}
      {page === 'goals' && (
        <ChoicePage
          title="What is your primary goal for implementing LG AI Home?"
          items={goals}
          selected={selectedGoal}
          onSelect={setSelectedGoal}
          next={() => go('budget')}
          columns={2}
          visual="plain"
        />
      )}
      {page === 'budget' && (
        <BudgetPage
          selectedBudget={selectedBudget}
          setSelectedBudget={setSelectedBudget}
          selectedAutomation={selectedAutomation}
          setSelectedAutomation={setSelectedAutomation}
          next={() => go('scene')}
        />
      )}
      {page === 'scene' && <ScenePage onBack={back} next={() => go('summary')} />}
      {page === 'summary' && <SummaryPage onGenerate={() => go('nextSteps')} />}
      {page === 'nextSteps' && <NextStepsPage onGo={go} />}
      {page === 'packages' && <PackagesPage next={() => go('showroom')} />}
      {page === 'showroom' && <ShowroomPage />}
      {page === 'contact' && <ContactPage />}
      {page === 'blog' && <BlogPage />}
      {page === 'profile' && <ProfilePage onGo={go} />}
      {page === 'menu' && <MenuPage onGo={go} />}
    </>
  );

  if (isDesktop) {
    return (
      <View style={styles.desktopPage}>
        <DesktopHeader onGo={go} />
        {page === 'home' && <DesktopHome onGo={go} />}
        {page === 'rooms' && <DesktopExperience selected={selectedRoom} onSelect={setSelectedRoom} next={() => go('appliances')} />}
        {page === 'appliances' && <DesktopChoice title="Choose LG AI appliances" items={appliances} selected={selectedAppliance} onSelect={setSelectedAppliance} next={() => go('goals')} images={productImages} />}
        {page === 'goals' && <DesktopChoice title="Choose your smart-home goal" items={goals} selected={selectedGoal} onSelect={setSelectedGoal} next={() => go('budget')} images={goalImages} />}
        {page === 'budget' && <DesktopBudget selectedBudget={selectedBudget} setSelectedBudget={setSelectedBudget} selectedAutomation={selectedAutomation} setSelectedAutomation={setSelectedAutomation} next={() => go('scene')} />}
        {page === 'scene' && <DesktopScene onBack={back} next={() => go('summary')} />}
        {page === 'summary' && <DesktopSummary onGenerate={() => go('nextSteps')} />}
        {page === 'nextSteps' && <DesktopNextSteps onGo={go} />}
        {page === 'packages' && <DesktopPackages onGo={go} />}
        {page === 'showroom' && <DesktopShowroom />}
        {page === 'contact' && <DesktopContact />}
        {page === 'blog' && <DesktopBlog onGo={go} />}
        {!['home', 'rooms', 'appliances', 'goals', 'budget', 'scene', 'summary', 'nextSteps', 'packages', 'showroom', 'contact', 'blog'].includes(page) && <View style={styles.desktopFlow}>{content}</View>}
        <AssistantButton onPress={() => setChatOpen(true)} desktop />
        <ChatBotSheet open={chatOpen} onClose={() => setChatOpen(false)} desktop />
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <View style={[styles.mobileScaleWrap, { minHeight: 602 * mobileScale }]}>
        <View style={[styles.frame, { width: '100%', zoom: mobileScale } as never]}>
          <Header canGoBack={canGoBack} onBack={back} onGo={go} />
          {content}
          <AssistantButton onPress={() => setChatOpen(true)} />
          <ChatBotSheet open={chatOpen} onClose={() => setChatOpen(false)} />
        </View>
      </View>
    </View>
  );
}



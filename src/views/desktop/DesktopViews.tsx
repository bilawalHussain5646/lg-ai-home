import { ImageBackground, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Building2, Home, Package, Phone, RotateCcw } from 'lucide-react';
import { automation, blogPosts, budgets, desktopHeroUri, productImages, quoteItems, roomImages, rooms } from '../../data/content';
import { FaqList } from '../../components/faq/FaqList';
import { SmartHomeModel } from '../../components/visuals/SmartHomeModel';
import { styles } from '../../styles/appStyles';
import type { Page } from '../../types/page';
export function DesktopHeader({ onGo }: { onGo: (page: Page) => void }) {
  return (
    <View style={styles.desktopHeaderWrap}>
      <View style={styles.desktopHeader}>
        <Pressable style={styles.desktopBrand} onPress={() => onGo('home')}>
          <View style={styles.desktopLogoMark}>
            <Home size={18} color="#fff" />
          </View>
          <Text style={styles.desktopBrandText}>LG AI Home</Text>
        </Pressable>
        <View style={styles.desktopNavLinks}>
          {[
            ['Experience', 'rooms'],
            ['Packages', 'packages'],
            ['Blog', 'blog'],
            ['Contact', 'contact'],
          ].map(([label, target]) => (
            <Pressable key={label} onPress={() => onGo(target as Page)}>
              <Text style={styles.desktopNavText}>{label}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.desktopActions}>
          <Pressable style={styles.desktopTabActive} onPress={() => onGo('home')}>
            <Text style={styles.desktopTabText}>Experience</Text>
          </Pressable>
          <Pressable style={styles.desktopTab} onPress={() => onGo('contact')}>
            <Text style={styles.desktopTabDarkText}>Enterprise</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export function DesktopHome({ onGo }: { onGo: (page: Page) => void }) {
  return (
    <ScrollView style={styles.desktopBody} showsVerticalScrollIndicator={false}>
      <Text style={styles.desktopPromo}>Save up to 200 SAR with LG Free Delivery & Installation | Shop Now</Text>
      <View style={styles.desktopHeroOuter}>
        <ImageBackground source={{ uri: desktopHeroUri }} style={styles.desktopHero} imageStyle={styles.desktopHeroBgImage} resizeMode="cover">
        <View style={styles.desktopHeroShade} />
        <View style={styles.desktopHeroCopy}>
          <Text style={styles.desktopEyebrow}>LG ThinQ ON Smart Living</Text>
          <Text style={styles.desktopHeroTitle}>Anyone can easily create their own AI home.</Text>
          <Text style={styles.desktopHeroSubtitle}>
            Build a connected home that learns your routines, automates comfort, and brings LG appliances and IoT devices together.
          </Text>
          <View style={styles.desktopHeroButtons}>
            <Pressable style={styles.desktopPrimaryCta} onPress={() => onGo('rooms')}>
              <Text style={styles.desktopPrimaryCtaText}>Start the Experience</Text>
            </Pressable>
            <Pressable style={styles.desktopSecondaryCta} onPress={() => onGo('packages')}>
              <Text style={styles.desktopSecondaryCtaText}>View Packages</Text>
            </Pressable>
          </View>
        </View>
        </ImageBackground>
      </View>

      <View style={styles.desktopSection}>
        <Text style={styles.desktopSectionTitle}>Latest Blog Posts</Text>
        <View style={styles.desktopBlogGrid}>
          {blogPosts.map((post) => (
            <Pressable style={styles.desktopBlogCard} key={post.title} onPress={() => onGo('blog')}>
              <ImageBackground source={{ uri: post.uri }} style={styles.desktopBlogImage} imageStyle={styles.desktopCardImageRadius} />
              <Text style={styles.desktopBlogTitle}>{post.title}</Text>
              <Text style={styles.desktopReadMore}>Read more +</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.desktopSection}>
        <Text style={styles.desktopSectionTitle}>Available Packages</Text>
        <View style={styles.desktopPackageGrid}>
          {[
            ['STARTER', 'Basic Smart IoT Foundation', false],
            ['PLUS', 'Connected Smart Living', false],
            ['PRO', 'AI Smart Home by Scenario', false],
            ['FULL HOME AUTOMATION', 'Autonomous AI Living orchestration', true],
          ].map(([title, copy, dark]) => (
            <Pressable key={String(title)} style={[styles.desktopPackageCard, dark && styles.desktopPackageCardDark]} onPress={() => onGo('packages')}>
              <Text style={[styles.desktopPackageTitle, dark && styles.desktopPackageDarkText]}>{title}</Text>
              <Text style={[styles.desktopPackageCopy, dark && styles.desktopPackageDarkSubtext]}>{copy}</Text>
              <Text style={[styles.desktopPackageArrow, dark && styles.desktopPackageDarkText]}>→</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.desktopSplitSection}>
        <View style={styles.desktopAboutCopy}>
          <Text style={styles.desktopSectionTitle}>About the Experience</Text>
          <Text style={styles.desktopParagraph}>
            See the entire home in real time with a 2D home view, pick the rooms you want to automate, and generate a quote from your selected LG appliances, IoT devices, and scenes.
          </Text>
          <Pressable style={styles.desktopPrimaryCtaSmall} onPress={() => onGo('rooms')}>
            <Text style={styles.desktopPrimaryCtaText}>Create My AI Home</Text>
          </Pressable>
        </View>
        <View style={styles.desktopDevicePanel}>
          <SmartHomeModel large />
        </View>
      </View>

      <View style={styles.desktopSection}>
        <Text style={styles.desktopSectionTitle}>Compatible Products</Text>
        <Text style={styles.desktopMuted}>LG Electronics' Core Tech meets Intelligence AI</Text>
        <View style={styles.desktopProductGrid}>
          {['AI Washer', 'Smart Fridge', 'Air Purifier', 'Door Lock', 'Sensor', 'Air Quality'].map((item, index) => (
            <View style={styles.desktopProductCard} key={item}>
              <ImageBackground source={{ uri: productImages[index] }} style={styles.desktopProductImage} imageStyle={styles.desktopProductImageRadius} />
              <Text style={styles.desktopProductName}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.desktopFaqSection}>
        <Text style={styles.desktopSectionTitle}>LG AI Home FAQs</Text>
        <FaqList desktop />
      </View>
    </ScrollView>
  );
}

export function DesktopExperience({ selected, onSelect, next }: { selected: string; onSelect: (item: string) => void; next: () => void }) {
  return <DesktopChoice title="Select your room style" items={rooms} selected={selected} onSelect={onSelect} next={next} images={roomImages} />;
}

export function DesktopChoice({
  title,
  items,
  selected,
  onSelect,
  next,
  images = roomImages,
}: {
  title: string;
  items: string[];
  selected: string;
  onSelect: (item: string) => void;
  next: () => void;
  images?: string[];
}) {
  return (
    <View style={styles.desktopRoutePage}>
      <View style={styles.desktopRouteHeader}>
        <Text style={styles.desktopEyebrow}>LG AI Home Experience</Text>
        <Text style={styles.desktopRouteTitle}>{title}</Text>
        <Text style={styles.desktopRouteSubtitle}>Choose what fits your home. The experience will build a recommended AI home setup from your selections.</Text>
      </View>
      <View style={styles.desktopChoiceGrid}>
        {items.map((item, index) => (
          <Pressable key={item} style={[styles.desktopChoiceCard, selected === item && styles.desktopChoiceCardActive]} onPress={() => onSelect(item)}>
            <DesktopChoiceVisual label={item} uri={images[index % images.length]} index={index} />
            <Text style={[styles.desktopChoiceTitle, selected === item && styles.desktopChoiceTitleActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={styles.desktopPrimaryCtaSmall} onPress={next}>
        <Text style={styles.desktopPrimaryCtaText}>Continue</Text>
      </Pressable>
    </View>
  );
}

export function DesktopChoiceVisual({ label, index }: { label: string; uri: string; index: number }) {
  const palette = [
    ['#e8f3e8', '#67b583'],
    ['#f1e8e8', '#333333'],
    ['#f2e9f5', '#b875d7'],
    ['#e8eef6', '#6d9bd7'],
  ][index % 4];
  return (
    <View style={[styles.desktopChoiceImage, { backgroundColor: palette[0] }]}>
      <View style={[styles.choiceVisualIllustration, { backgroundColor: 'rgba(255,255,255,.76)' }]}>
        <Text style={styles.choiceVisualBigText}>{label}</Text>
        <View style={styles.choiceVisualLineWide} />
        <View style={styles.choiceVisualLine} />
        <View style={[styles.choiceVisualBlock, { backgroundColor: palette[1] }]} />
        <View style={[styles.choiceVisualTallBlock, { backgroundColor: palette[1] }]} />
        <View style={[styles.choiceVisualDot, { backgroundColor: palette[1] }]} />
      </View>
      <View style={[styles.choiceVisualOrb, { backgroundColor: `${palette[1]}33` }]} />
      <View style={styles.choiceVisualPanel}>
        <Text style={styles.choiceVisualText}>{label}</Text>
      </View>
    </View>
  );
}

export function DesktopBudget({
  selectedBudget,
  setSelectedBudget,
  selectedAutomation,
  setSelectedAutomation,
  next,
}: {
  selectedBudget: string;
  setSelectedBudget: (value: string) => void;
  selectedAutomation: string;
  setSelectedAutomation: (value: string) => void;
  next: () => void;
}) {
  return (
    <View style={styles.desktopRoutePage}>
      <View style={styles.desktopRouteHeader}>
        <Text style={styles.desktopEyebrow}>Budget & Automation</Text>
        <Text style={styles.desktopRouteTitle}>Pick your budget and AI level</Text>
      </View>
      <Text style={styles.desktopMiniHeading}>Estimated Budget</Text>
      <View style={styles.desktopThreeGrid}>
        {budgets.map((item) => (
          <Pressable key={item} style={[styles.desktopOptionCard, selectedBudget === item && styles.desktopChoiceCardActive]} onPress={() => setSelectedBudget(item)}>
            <Text style={styles.desktopChoiceTitle}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.desktopMiniHeading}>Automation Level</Text>
      <View style={styles.desktopThreeGrid}>
        {automation.map((item) => (
          <Pressable key={item} style={[styles.desktopOptionCard, selectedAutomation === item && styles.desktopChoiceCardActive]} onPress={() => setSelectedAutomation(item)}>
            <Text style={styles.desktopChoiceTitle}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={styles.desktopPrimaryCtaSmall} onPress={next}>
        <Text style={styles.desktopPrimaryCtaText}>Continue</Text>
      </Pressable>
    </View>
  );
}

export function DesktopScene({ onBack, next }: { onBack: () => void; next: () => void }) {
  return (
    <View style={styles.desktopRoutePage}>
      <View style={styles.desktopRouteHeader}>
        <Text style={styles.desktopEyebrow}>Scene Automation</Text>
        <Text style={styles.desktopRouteTitle}>Good Morning</Text>
        <Text style={styles.desktopRouteSubtitle}>Preview how LG AI Home can coordinate lighting, curtains, comfort, and appliances in one scene.</Text>
      </View>
      <View style={styles.desktopSceneLayout}>
        <View style={styles.desktopSceneVisual}>
          <SmartHomeModel large />
          {['Curtain Control', 'RGB LED Lights', 'Light Switch'].map((label, index) => (
            <View key={label} style={[styles.desktopSceneLabel, index === 1 && styles.desktopSceneLabelRight, index === 2 && styles.desktopSceneLabelLower]}>
              <Text style={styles.desktopSceneLabelText}>{label}</Text>
            </View>
          ))}
        </View>
        <View style={styles.desktopScenePanel}>
          <Text style={styles.desktopMiniHeading}>Recommended scenes</Text>
          {['Movie Time', 'Energy Saver', 'Hosting Mode', 'Night Mode'].map((label, index) => (
            <View key={label} style={[styles.desktopSceneOption, index % 2 === 0 && styles.desktopSceneOptionActive]}>
              <Text style={[styles.desktopSceneOptionText, index % 2 === 0 && styles.desktopSceneOptionActiveText]}>{label}</Text>
            </View>
          ))}
          <View style={styles.desktopButtonRow}>
            <Pressable style={styles.desktopSecondaryCta} onPress={onBack}>
              <Text style={styles.desktopSecondaryCtaText}>Go Back</Text>
            </Pressable>
            <Pressable style={styles.desktopPrimaryCta} onPress={next}>
              <Text style={styles.desktopPrimaryCtaText}>Continue</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

export function DesktopSummary({ onGenerate }: { onGenerate: () => void }) {
  return (
    <View style={styles.desktopRoutePage}>
      <View style={styles.desktopRouteHeader}>
        <Text style={styles.desktopEyebrow}>Quote Summary</Text>
        <Text style={styles.desktopRouteTitle}>Your selections</Text>
      </View>
      <View style={styles.desktopSummaryGrid}>
        <View style={styles.desktopSummaryCard}>
          <Text style={styles.desktopMiniHeading}>Items Selected</Text>
          {quoteItems.map(([label, price]) => (
            <View style={styles.desktopQuoteRow} key={label}>
              <View style={styles.itemIcon} />
              <Text style={styles.desktopQuoteLabel}>{label}</Text>
              <Text style={styles.desktopQuotePrice}>{price}</Text>
            </View>
          ))}
        </View>
        <View style={styles.desktopSummaryCard}>
          <Text style={styles.desktopMiniHeading}>Budget Summary</Text>
          <View style={styles.desktopQuoteRow}>
            <Text style={styles.desktopQuoteLabel}>Package Total</Text>
            <Text style={styles.desktopQuotePrice}>$9000</Text>
          </View>
          <View style={styles.desktopQuoteRow}>
            <Text style={styles.desktopQuoteLabel}>Installation Fees</Text>
            <Text style={styles.desktopQuotePrice}>$1500</Text>
          </View>
          <View style={styles.divider} />
          <Text style={styles.desktopTotal}>Total: $10500</Text>
          <Pressable style={styles.desktopPrimaryCtaSmall} onPress={onGenerate}>
            <Text style={styles.desktopPrimaryCtaText}>Generate Quote</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export function DesktopNextSteps({ onGo }: { onGo: (page: Page) => void }) {
  const cards: Array<[Page, string, string, React.ReactNode]> = [
    ['packages', 'View Packages', 'Compare AI Home plans', <Package size={34} color="#8b5e3c" />],
    ['showroom', 'Book Showroom', 'Schedule a visit', <Building2 size={34} color="#8b5e3c" />],
    ['contact', 'Contact Sales', 'Speak to an expert', <Phone size={34} color="#333" />],
    ['rooms', 'Back to Experience', 'Edit your selection', <RotateCcw size={34} color="#4f86a8" />],
  ];
  return (
    <View style={styles.desktopRoutePage}>
      <View style={styles.desktopRouteHeader}>
        <Text style={styles.desktopEyebrow}>Next Steps</Text>
        <Text style={styles.desktopRouteTitle}>What would you like to do?</Text>
      </View>
      <View style={styles.desktopNextGrid}>
        {cards.map(([target, title, subtitle, icon]) => (
          <Pressable key={title} style={styles.desktopNextCard} onPress={() => onGo(target)}>
            {icon}
            <Text style={styles.desktopNextTitle}>{title}</Text>
            <Text style={styles.desktopNextSubtitle}>{subtitle}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function DesktopPackages({ onGo }: { onGo: (page: Page) => void }) {
  const cards = [
    ['Starter', '$2,500+', 'Lighting, hub, and basic control for one room.'],
    ['Plus', '$7,500+', 'Security, energy monitoring, scenes, and LG appliance pairing.'],
    ['Pro', '$10,000+', 'Full AI orchestration with scenarios, installation, and showroom support.'],
  ];
  return (
    <View style={styles.desktopRoutePage}>
      <View style={styles.desktopRouteHeader}>
        <Text style={styles.desktopEyebrow}>Packages</Text>
        <Text style={styles.desktopRouteTitle}>Choose your AI Home package</Text>
      </View>
      <View style={styles.desktopThreeGrid}>
        {cards.map(([title, price, copy], index) => (
          <Pressable key={title} style={[styles.desktopPricingCard, index === 2 && styles.desktopPricingCardDark]} onPress={() => onGo('showroom')}>
            <Text style={[styles.desktopPricingTitle, index === 2 && styles.desktopPackageDarkText]}>{title}</Text>
            <Text style={[styles.desktopPricingPrice, index === 2 && styles.desktopPackageDarkText]}>{price}</Text>
            <Text style={[styles.desktopPricingCopy, index === 2 && styles.desktopPackageDarkSubtext]}>{copy}</Text>
            <Text style={[styles.desktopPackageArrow, index === 2 && styles.desktopPackageDarkText]}>→</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function DesktopContact() {
  return (
    <View style={styles.desktopRoutePage}>
      <View style={styles.desktopContactLayout}>
        <View style={styles.desktopContactCopy}>
          <Text style={styles.desktopEyebrow}>Contact Sales</Text>
          <Text style={styles.desktopRouteTitle}>Talk to an LG AI Home specialist</Text>
          <Text style={styles.desktopRouteSubtitle}>Share your home details and the team will help build the right smart-home package.</Text>
        </View>
        <View style={styles.desktopContactForm}>
          {['Full name', 'Email address', 'Phone number', 'City'].map((label) => (
            <TextInput key={label} placeholder={label} placeholderTextColor="#8c8177" style={styles.desktopInput} />
          ))}
          <TextInput placeholder="Tell us about your project" placeholderTextColor="#8c8177" style={[styles.desktopInput, styles.desktopMessage]} multiline />
          <Pressable style={styles.desktopPrimaryCta}>
            <Text style={styles.desktopPrimaryCtaText}>Submit Request</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export function DesktopShowroom() {
  const fields = ['Name', 'Email', 'Phone Number', 'Country', 'Date', 'Time', 'No. of Visitors', 'Type of Interest'];
  return (
    <View style={styles.desktopRoutePage}>
      <View style={styles.desktopContactLayout}>
        <View style={styles.desktopContactCopy}>
          <Text style={styles.desktopEyebrow}>Book Showroom Visit</Text>
          <Text style={styles.desktopRouteTitle}>Experience LG AI Home in person</Text>
          <Text style={styles.desktopRouteSubtitle}>
            Schedule a guided visit and explore appliances, IoT scenes, security, energy automation, and complete home packages with an LG specialist.
          </Text>
          <View style={styles.desktopShowroomInfo}>
            {['Guided AI Home walkthrough', 'Package and quote consultation', 'Live appliance and IoT demos'].map((item) => (
              <View style={styles.desktopShowroomInfoRow} key={item}>
                <View style={styles.desktopShowroomDot} />
                <Text style={styles.desktopShowroomInfoText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.desktopShowroomForm}>
          <Text style={styles.desktopFormTitle}>Visit Details</Text>
          <View style={styles.desktopFieldGrid}>
            {fields.map((label) => (
              <TextInput key={label} placeholder={label} placeholderTextColor="#8c8177" style={[styles.desktopInput, styles.desktopGridInput]} />
            ))}
          </View>
          <TextInput placeholder="Additional Notes (optional)" placeholderTextColor="#8c8177" style={[styles.desktopInput, styles.desktopMessage]} multiline />
          <Pressable style={styles.desktopPrimaryCta}>
            <Text style={styles.desktopPrimaryCtaText}>Book Visit</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export function DesktopBlog({ onGo }: { onGo: (page: Page) => void }) {
  return (
    <ScrollView style={styles.desktopBody} showsVerticalScrollIndicator={false}>
      <ImageBackground source={{ uri: blogPosts[0].uri }} style={styles.desktopArticleHero} imageStyle={styles.desktopArticleHeroRadius}>
        <Text style={styles.desktopArticleBadge}>Getting Started</Text>
        <Text style={styles.desktopArticleTitle}>What makes a home more human?</Text>
      </ImageBackground>
      <View style={styles.desktopArticleBody}>
        <Text style={styles.desktopParagraph}>LG AI Home connects appliances, sensors, scenes, and routines into one living system. It helps the home respond to daily needs instead of asking users to manage every device manually.</Text>
        <Text style={styles.desktopMiniHeading}>Recommended Reads</Text>
        <View style={styles.desktopBlogGrid}>
          {blogPosts.map((post) => (
            <Pressable style={styles.desktopBlogCard} key={post.title} onPress={() => onGo('blog')}>
              <ImageBackground source={{ uri: post.uri }} style={styles.desktopBlogImage} imageStyle={styles.desktopCardImageRadius} />
              <Text style={styles.desktopBlogTitle}>{post.title}</Text>
              <Text style={styles.desktopReadMore}>Read more +</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}


import { ImageBackground, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { ArrowLeft, Building2, Home, Menu, Package, Phone, RotateCcw, Search, UserRound } from 'lucide-react';
import { automation, blogPosts, budgets, productImages, quoteItems } from '../../data/content';
import { FaqList } from '../../components/faq/FaqList';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { MiniVisual } from '../../components/visuals/ProductVisuals';
import { SmartHomeModel } from '../../components/visuals/SmartHomeModel';
import { styles } from '../../styles/appStyles';
import type { Page } from '../../types/page';
export function Header({ canGoBack, onBack, onGo }: { canGoBack: boolean; onBack: () => void; onGo: (page: Page) => void }) {
  return (
    <>
      <View style={styles.tabs}>
        <Pressable style={[styles.tab, styles.activeTab]} onPress={() => onGo('home')}>
          <Text style={[styles.tabText, styles.activeTabText]}>Experience</Text>
        </Pressable>
        <Pressable style={styles.tab} onPress={() => onGo('contact')}>
          <Text style={styles.tabText}>Enterprise</Text>
        </Pressable>
      </View>
      <Text style={styles.promo}>Save up to 200 SAR with LG Free Delivery &amp; Installation | Shop Now</Text>
      <View style={styles.nav}>
        <Pressable style={styles.backButton} onPress={onBack}>
          {canGoBack ? <ArrowLeft size={16} color="#222" /> : null}
        </Pressable>
        <View style={styles.searchBox}>
          <Search size={14} color="#8d8d8d" strokeWidth={1.8} />
          <TextInput placeholder="Search..." placeholderTextColor="#8d8d8d" style={styles.searchInput} />
        </View>
        <Pressable style={styles.profileButton} onPress={() => onGo('profile')}>
          <UserRound size={17} color="#777" />
        </Pressable>
        <Pressable style={styles.menuButton} onPress={() => onGo('menu')}>
          <Menu size={22} color="#303030" />
        </Pressable>
      </View>
    </>
  );
}

export function HomePage({ onGo }: { onGo: (page: Page) => void }) {
  return (
    <ScrollView style={styles.body} contentContainerStyle={styles.homeContent} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={styles.heroGlow} />
        <View style={styles.heroCurve} />
        <View style={styles.heroStripe} />
        <View style={styles.heroCopy}>
          <Text style={styles.heroTitle}>Anyone can easily create their own AI home.</Text>
          <Text style={styles.heroSubtitle}>Create a smart life with LG ThinQ ON.</Text>
          <Pressable style={styles.cta} onPress={() => onGo('rooms')}>
            <Text style={styles.ctaText}>Start the Experience</Text>
          </Pressable>
          <Text style={styles.terms}>Terms &amp; Conditions</Text>
        </View>
        <View style={styles.brand}>
          <Home size={18} color="#fff" />
          <Text style={styles.brandText}>LG AI Home</Text>
        </View>
        <SmartHomeModel />
      </View>
      <View style={styles.blogSection}>
        <Text style={styles.sectionTitle}>Latest Blog Posts</Text>
        <View style={styles.blogGrid}>
          {blogPosts.map((post) => (
            <Pressable style={styles.blogCard} key={post.title} onPress={() => onGo('blog')}>
              <ImageBackground source={{ uri: post.uri }} style={styles.blogImage} imageStyle={styles.blogImageRadius} />
              <Text style={styles.blogTitle}>{post.title}</Text>
              <Text style={styles.readMore}>Read more +</Text>
            </Pressable>
          ))}
        </View>
      </View>
      <View style={styles.packageSection}>
        <Text style={styles.sectionTitle}>Available Packages</Text>
        <PackageList onGo={onGo} />
      </View>
      <View style={styles.aboutSection}>
        <Text style={styles.sectionTitle}>About the Experience</Text>
        <Text style={styles.aboutText}>See entire home in real time with the 2D Home view.</Text>
        <Pressable style={styles.learnButton} onPress={() => onGo('blog')}>
          <Text style={styles.learnButtonText}>Learn More</Text>
        </Pressable>
        <View style={styles.logoRow}>
          <Text style={styles.lgLogo}>LG <Text style={styles.aiMark}>AI</Text> Home</Text>
          <View style={styles.homeyWrap}>
            <View style={styles.homeyRing} />
            <Text style={styles.homeyText}>Powered by{'\n'}Homey</Text>
          </View>
        </View>
      </View>
      <ProductSection title="Compatible Products" subtitle="LG Electronics' Core Tech meets Intelligence AI" items={['AI Washer', 'Smart Fridge', 'Air Purifier']} kind="appliance" />
      <ProductSection title="IoT Devices" subtitle="Various compatible devices" items={['Door Lock', 'Sensor', 'Air Quality']} kind="iot" />
      <View style={styles.faqSection}>
        <Text style={styles.sectionTitle}>LG AI Home FAQs</Text>
        <FaqList />
      </View>
    </ScrollView>
  );
}

export function PackageList({ onGo }: { onGo: (page: Page) => void }) {
  const packages = [
    ['STARTER', 'Basic Smart IoT Foundation\n(Lighting / Basic control)', false],
    ['PLUS', 'Connected Smart Living\n(Starter + Security / Energy)', false],
    ['PRO', 'AI Smart Home by Scenario\n(Scenario Automation)', false],
    ['FULL HOME AUTOMATION', 'Autonomous AI Living\norchestration', true],
  ] as const;
  return (
    <View style={styles.packageList}>
      {packages.map(([title, copy, dark]) => (
        <Pressable key={title} style={[styles.packageCard, dark && styles.darkPackageCard]} onPress={() => onGo('packages')}>
          <View style={[styles.packageAccent, dark && styles.darkPackageAccent]} />
          <View style={styles.packageCardText}>
            <Text style={[styles.packageCardTitle, dark && styles.darkPackageText]}>{title}</Text>
            <Text style={[styles.packageCardCopy, dark && styles.darkPackageSubtext]}>{copy}</Text>
          </View>
          <Text style={[styles.packageArrow, dark && styles.darkPackageText]}>→</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function ProductSection({ title, subtitle, items, kind }: { title: string; subtitle: string; items: string[]; kind: 'appliance' | 'iot' }) {
  return (
    <View style={styles.productSection}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.productSubtitle}>{subtitle}</Text>
      <View style={styles.productGrid}>
        {items.map((item, index) => (
          <View style={styles.productCard} key={item}>
            <ImageBackground source={{ uri: productImages[(kind === 'appliance' ? index : index + 3) % productImages.length] }} style={styles.mobileProductImage} imageStyle={styles.mobileProductImageRadius} />
            <Text style={styles.productName}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}


export function ChoicePage({
  title,
  items,
  selected,
  onSelect,
  next,
  columns,
  visual,
}: {
  title: string;
  items: string[];
  selected: string;
  onSelect: (item: string) => void;
  next: () => void;
  columns: 2 | 3;
  visual: 'room' | 'appliance' | 'plain';
}) {
  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>{title}</Text>
      <View style={columns === 2 ? styles.twoGrid : styles.threeGrid}>
        {items.map((item, index) => (
          <Pressable
            key={item}
            style={[styles.choiceCard, selected === item && styles.selectedCard, columns === 3 && styles.smallChoiceCard]}
            onPress={() => onSelect(item)}
          >
            {visual !== 'plain' ? <MiniVisual kind={visual} index={index} /> : null}
            <Text style={[styles.choiceText, selected === item && styles.selectedText]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <PrimaryButton label="Next" onPress={next} />
    </View>
  );
}

export function BudgetPage({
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
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Select Estimated Budget</Text>
      <Text style={styles.helperText}>Choose the budget range that best fits your project</Text>
      <View style={styles.threeGrid}>
        {budgets.map((item) => (
          <Pressable key={item} style={[styles.choiceCard, styles.smallChoiceCard, selectedBudget === item && styles.selectedCard]} onPress={() => setSelectedBudget(item)}>
            <Text style={[styles.choiceText, selectedBudget === item && styles.selectedText]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.screenTitle}>What level of AI automation do you want?</Text>
      <View style={styles.threeGrid}>
        {automation.map((item) => (
          <Pressable key={item} style={[styles.choiceCard, styles.smallChoiceCard, selectedAutomation === item && styles.selectedCard]} onPress={() => setSelectedAutomation(item)}>
            <Text style={[styles.choiceText, selectedAutomation === item && styles.selectedText]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <PrimaryButton label="Next" onPress={next} />
    </View>
  );
}

export function ScenePage({ onBack, next }: { onBack: () => void; next: () => void }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Good Morning</Text>
      <Text style={styles.helperText}>Automate your home with pre-built or custom scenes</Text>
      <View style={styles.sceneBox}>
        <SmartHomeModel large />
        {['Curtain Control', 'RGB LED Lights', 'Light Switch'].map((label, index) => (
          <View key={label} style={[styles.sceneLabel, index === 1 && styles.sceneLabelRight, index === 2 && styles.sceneLabelLower]}>
            <Text style={styles.sceneLabelText}>{label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.sceneGrid}>
        {['Movie Time', 'Energy Saver', 'Hosting Mode', 'Night Mode'].map((label, index) => (
          <Pressable key={label} style={[styles.sceneChip, index % 2 === 0 && styles.sceneChipActive]}>
            <Text style={[styles.sceneChipText, index % 2 === 0 && styles.activeChipText]}>{label}</Text>
          </Pressable>
        ))}
      </View>
      <PrimaryButton label="Go Back" onPress={onBack} />
      <PrimaryButton label="Next" onPress={next} />
    </View>
  );
}

export function SummaryPage({ onGenerate }: { onGenerate: () => void }) {
  return (
    <ScrollView style={styles.body} contentContainerStyle={styles.formContent} showsVerticalScrollIndicator={false}>
      <Text style={styles.screenTitle}>Your Selections</Text>
      <Text style={styles.helperText}>Review your chosen products and configurations</Text>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Items Selected</Text>
        {quoteItems.map(([label, price]) => (
          <View style={styles.itemRow} key={label}>
            <View style={styles.itemIcon} />
            <Text style={styles.itemLabel}>{label}</Text>
            <Text style={styles.itemPrice}>{price}</Text>
          </View>
        ))}
      </View>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Budget Samary</Text>
        <View style={styles.totalRow}>
          <Text style={styles.itemLabel}>Package Total</Text>
          <Text style={styles.itemPrice}>$9000</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.itemLabel}>Installation Fees</Text>
          <Text style={styles.itemPrice}>$1500</Text>
        </View>
        <View style={styles.divider} />
        <Text style={styles.totalText}>Total: $10500</Text>
      </View>
      <PrimaryButton label="Generate Quote" onPress={onGenerate} />
    </ScrollView>
  );
}

export function NextStepsPage({ onGo }: { onGo: (page: Page) => void }) {
  const cards: Array<[Page, string, string, React.ReactNode]> = [
    ['packages', 'View Packages', 'Compare AI Home plans', <Package size={24} color="#8b5e3c" />],
    ['showroom', 'Book Showroom', 'Schedule a visit', <Building2 size={24} color="#8b5e3c" />],
    ['contact', 'Contact Sales', 'Speak to an expert', <Phone size={24} color="#333" />],
    ['rooms', 'Back to Experience', 'Edit your selection', <RotateCcw size={24} color="#4f86a8" />],
  ];
  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>What would you like to do?</Text>
      <Text style={styles.helperText}>Choose your next step in the LG AI Home journey</Text>
      <View style={styles.twoGrid}>
        {cards.map(([target, title, subtitle, icon]) => (
          <Pressable key={title} style={styles.nextCard} onPress={() => onGo(target)}>
            {icon}
            <Text style={styles.nextTitle}>{title}</Text>
            <Text style={styles.nextSubtitle}>{subtitle}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function PackagesPage({ next }: { next: () => void }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>View Packages</Text>
      <Text style={styles.helperText}>Choose the AI Home plan that fits your needs</Text>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Silver Package</Text>
        <Text style={styles.helperText}>Total: $9000</Text>
        {quoteItems.map(([label, price]) => (
          <View style={styles.itemRow} key={label}>
            <View style={styles.itemIcon} />
            <Text style={styles.itemLabel}>{label}</Text>
            <Text style={styles.itemPrice}>{price}</Text>
          </View>
        ))}
      </View>
      <View style={styles.dots}>
        <View style={styles.activeDot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
      <PrimaryButton label="Next" onPress={next} />
    </View>
  );
}

export function ShowroomPage() {
  return (
    <ScrollView style={styles.body} contentContainerStyle={styles.formContent} showsVerticalScrollIndicator={false}>
      <Text style={styles.screenTitle}>Book Showroom Visit</Text>
      <Text style={styles.helperText}>Experience the LG AI Home firsthand at our showroom</Text>
      {['Name', 'Email', 'Phone Number', 'Country', 'Date', 'Time', 'No. of Visitors', 'Type of Interest'].map((placeholder) => (
        <TextInput key={placeholder} style={styles.input} placeholder={placeholder} placeholderTextColor="#c7c0b8" />
      ))}
      <TextInput style={[styles.input, styles.messageInput]} placeholder="Additional Notes (optional)" placeholderTextColor="#c7c0b8" multiline />
      <PrimaryButton label="Book Visit" onPress={() => undefined} />
    </ScrollView>
  );
}

export function ContactPage() {
  return (
    <ScrollView style={styles.body} contentContainerStyle={styles.formContent} showsVerticalScrollIndicator={false}>
      <Text style={styles.screenTitle}>Contact Sales</Text>
      <Text style={styles.helperText}>Our AI Home experts are ready to help you</Text>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Call Us</Text>
        <Text style={styles.contactText}>Home Appliances &amp; Entertainment</Text>
        <Text style={styles.contactBold}>Toll Free: 800 126 9999</Text>
        <Text style={styles.contactBold}>WhatsApp: 53 008 4411</Text>
        <Text style={styles.contactText}>Air Conditioners &amp; Purifiers (Shaker Group)</Text>
        <Text style={styles.contactBold}>Toll Free: 800 244 5454</Text>
        <Text style={styles.contactText}>Sales &amp; Promotions</Text>
        <Text style={styles.contactBold}>+966 55 221 8856</Text>
        <Text style={styles.salesTeam}>LG AI Home Sales Team</Text>
        <Text style={styles.contactText}>Available Mon-Sat, 9am-6pm</Text>
      </View>
      {['Full Name', 'Email Address', 'Message'].map((placeholder) => (
        <TextInput key={placeholder} style={styles.input} placeholder={placeholder} placeholderTextColor="#c7c0b8" />
      ))}
      <PrimaryButton label="Send Message" onPress={() => undefined} />
    </ScrollView>
  );
}

export function BlogPage() {
  return (
    <ScrollView style={styles.body} contentContainerStyle={styles.articleContent} showsVerticalScrollIndicator={false}>
      <ImageBackground source={{ uri: blogPosts[0].uri }} style={styles.articleHero}>
        <Text style={styles.articleHeroText}>What makes a home more human?</Text>
      </ImageBackground>
      <View style={styles.articleBody}>
        <View style={styles.articleMetaRow}>
          <Text style={styles.articleBadge}>LG AI Home</Text>
          <Text style={styles.articleMeta}>May 10, 2026 Â· 6 min read</Text>
        </View>
        <Text style={styles.articleTitle}>How LG AI Home is Redefining Smart Living in 2025</Text>
        <Text style={styles.articleAuthor}>LG Editorial Team{'\n'}Official LG AI Home Blog</Text>
        <Text style={styles.articleText}>
          The future of smart homes is no longer about controlling devices from your phone. LG AI Home represents a
          fundamental shift: a system that learns, adapts, and anticipates your needs before you even express them.
        </Text>
        <Text style={styles.articleSubhead}>What Makes LG AI Home Different?</Text>
        <Text style={styles.articleText}>
          Unlike conventional smart home systems, LG AI Home connects appliances, sensors, lighting, climate, and
          entertainment into one living experience.
        </Text>
        <View style={styles.quoteBlock}>
          <Text style={styles.quoteText}>"Your home should work for you - not the other way around."</Text>
        </View>
        <Text style={styles.articleSubhead}>Three Tiers for Every Lifestyle</Text>
        <Text style={styles.articleText}>• STARTER - Basic IoT foundation for lighting and essential controls.</Text>
        <Text style={styles.articleText}>• PLUS - Connected living with security and energy management.</Text>
        <Text style={styles.articleText}>• PRO - Full AI scenario automation for a truly autonomous home.</Text>
        <ImageBackground source={{ uri: blogPosts[1].uri }} style={styles.inlineArticleImage} imageStyle={styles.inlineArticleImageRadius}>
          <Text style={styles.inlineImageText}>The next generation of LG AI TV</Text>
        </ImageBackground>
        <Text style={styles.articleSubhead}>Getting Started</Text>
        <Text style={styles.articleText}>
          Sign into the LG AI Developer Portal and choose your package. The onboarding wizard connects your first
          devices and sets up automations in under 10 minutes.
        </Text>
        <View style={styles.tagSection}>
          <Text style={styles.tagLabel}>Tags</Text>
          <View style={styles.tagRow}>
            {['AI Home', 'Smart Living', 'LG ThinQ', 'IoT'].map((tag) => (
              <Text style={styles.tagPill} key={tag}>{tag}</Text>
            ))}
          </View>
        </View>
        <View style={styles.relatedSection}>
          <Text style={styles.sectionTitle}>Related Posts</Text>
          <View style={styles.blogGrid}>
            {blogPosts.map((post) => (
              <View style={styles.blogCard} key={post.title}>
                <ImageBackground source={{ uri: post.uri }} style={styles.blogImage} imageStyle={styles.blogImageRadius} />
                <Text style={styles.blogTitle}>{post.title}</Text>
                <Text style={styles.readMore}>Read more +</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export function ProfilePage({ onGo }: { onGo: (page: Page) => void }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Your LG AI Home</Text>
      <Text style={styles.helperText}>Sign in to save quotes, showroom bookings, and package preferences.</Text>
      <View style={styles.panel}>
        <UserRound size={34} color="#777" />
        <Text style={styles.panelTitle}>Guest Profile</Text>
        <Text style={styles.helperText}>Continue your experience or contact the LG AI Home sales team.</Text>
      </View>
      <PrimaryButton label="Start Experience" onPress={() => onGo('rooms')} />
      <PrimaryButton label="Contact Sales" onPress={() => onGo('contact')} />
    </View>
  );
}

export function MenuPage({ onGo }: { onGo: (page: Page) => void }) {
  const links: Array<[Page, string]> = [
    ['home', 'Home'],
    ['rooms', 'Start Experience'],
    ['packages', 'View Packages'],
    ['showroom', 'Book Showroom'],
    ['contact', 'Contact Sales'],
    ['blog', 'Blog'],
  ];
  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Menu</Text>
      <View style={styles.panel}>
        {links.map(([target, label]) => (
          <Pressable key={label} style={styles.menuRow} onPress={() => onGo(target)}>
            <Text style={styles.menuText}>{label}</Text>
            <Text style={styles.itemPrice}>+</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}


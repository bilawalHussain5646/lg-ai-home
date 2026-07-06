import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from '../../styles/appStyles';

export function FaqList({ desktop = false }: { desktop?: boolean }) {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = [
    ['What is LG AI Home?', 'It is a connected smart-home experience that combines LG appliances, IoT devices, scenes, and AI automation.'],
    ['How do I get started?', 'Start the Experience, choose your rooms, goals, appliances, budget, and the app will build a recommended package.'],
    ['What devices are compatible?', 'LG appliances, ThinQ ON hub, lighting, curtains, locks, sensors, CCTV, and supported IoT devices.'],
    ['Can I connect existing IoT devices?', 'Yes. Compatible devices can be included in scenes and automation flows when they support the required integrations.'],
  ];
  return (
    <View>
      {faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        return (
          <Pressable key={question} style={desktop ? styles.desktopFaqItem : styles.faqItem} onPress={() => setOpenIndex(isOpen ? -1 : index)}>
            <View style={desktop ? styles.desktopFaqRow : styles.faqRow}>
              <Text style={desktop ? styles.desktopFaqText : styles.faqText}>{question}</Text>
              <Text style={styles.faqPlus}>{isOpen ? '-' : '+'}</Text>
            </View>
            {isOpen ? <Text style={desktop ? styles.desktopFaqAnswer : styles.faqAnswer}>{answer}</Text> : null}
          </Pressable>
        );
      })}
    </View>
  );
}


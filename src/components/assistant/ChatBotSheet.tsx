import { Pressable, Text, TextInput, View } from 'react-native';
import { Send, X } from 'lucide-react';
import { styles } from '../../styles/appStyles';
import { IotVisual, MiniVisual } from '../visuals/ProductVisuals';

export function ChatBotSheet({ open, onClose, desktop = false }: { open: boolean; onClose: () => void; desktop?: boolean }) {
  if (!open) return null;
  return (
    <View style={[styles.chatSheet, desktop && styles.desktopChatSheet]}>
      <View style={styles.chatHandle} />
      <View style={styles.chatHeader}>
        <Text style={styles.chatTitle}>LG AI Home Assistant</Text>
        <Pressable style={styles.chatClose} onPress={onClose}>
          <X size={14} color="#333" />
        </Pressable>
      </View>
      <View style={styles.userBubble}>
        <Text style={styles.userBubbleText}>What LG and IoT products can help with security and energy savings?</Text>
      </View>
      <View style={styles.chatProductRow}>
        {[
          ['LG AC Dual Inverter', '$1200'],
          ['Door Lock', '$300'],
        ].map(([name, price], index) => (
          <View style={styles.chatProductCard} key={name}>
            {index === 0 ? <MiniVisual kind="appliance" index={2} /> : <IotVisual index={0} />}
            <Text style={styles.chatProductName}>{name}</Text>
            <Text style={styles.chatProductPrice}>{price}</Text>
          </View>
        ))}
      </View>
      <View style={styles.botBubble}>
        <Text style={styles.botBubbleText}>I recommend pairing efficient LG appliances with sensors, smart door access, and scene automation to reduce energy use while improving security.</Text>
      </View>
      <View style={styles.chatInputRow}>
        <TextInput placeholder="Ask about AI Smart Home..." placeholderTextColor="#9b948d" style={styles.chatInput} />
        <Pressable style={styles.chatSend}>
          <Send size={13} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}


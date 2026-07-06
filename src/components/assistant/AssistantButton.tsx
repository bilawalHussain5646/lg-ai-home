import { Pressable } from 'react-native';
import { Send } from 'lucide-react';
import { styles } from '../../styles/appStyles';

export function AssistantButton({ onPress, desktop = false }: { onPress: () => void; desktop?: boolean }) {
  return (
    <Pressable style={[styles.assistant, desktop && styles.desktopAssistant]} onPress={onPress}>
      <Send size={desktop ? 22 : 13} color="#fff" strokeWidth={2.2} />
    </Pressable>
  );
}


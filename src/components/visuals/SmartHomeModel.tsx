import { View } from 'react-native';
import { styles } from '../../styles/appStyles';

export function SmartHomeModel({ large = false }: { large?: boolean }) {
  return (
    <View style={[styles.homeModel, large && styles.largeHomeModel]}>
      <View style={[styles.room, styles.backLeft]}>
        <View style={styles.window} />
        <View style={styles.console} />
      </View>
      <View style={[styles.room, styles.backRight]}>
        <View style={styles.shelves} />
        <View style={styles.plant} />
      </View>
      <View style={[styles.room, styles.frontRoom]}>
        <View style={styles.rug} />
        <View style={styles.sofa} />
        <View style={styles.table} />
        <View style={styles.screenMini} />
      </View>
      {[{ left: 94, top: 18 }, { left: 133, top: 38 }, { left: 82, top: 53 }, { left: 116, top: 63 }, { left: 146, top: 70 }].map((pin) => (
        <View style={[styles.pin, pin]} key={`${pin.left}-${pin.top}`} />
      ))}
    </View>
  );
}


import { Text, View } from 'react-native';
import { styles } from '../../styles/appStyles';

export function MiniVisual({ kind, index }: { kind: 'room' | 'appliance'; index: number }) {
  if (kind === 'appliance') {
    return (
      <View style={styles.applianceVisual}>
        <View style={[styles.applianceBlock, index % 2 === 0 && styles.roundAppliance]} />
        <View style={styles.applianceAccent} />
      </View>
    );
  }
  return (
    <View style={styles.roomVisual}>
      <View style={styles.roomFloor} />
      <View style={styles.roomWall} />
      <View style={styles.roomFurniture} />
    </View>
  );
}



export function IotVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <View style={styles.lockVisual}>
        <View style={styles.lockLine} />
      </View>
    );
  }
  if (index === 1) {
    return (
      <View style={styles.sensorVisual}>
        <Text style={styles.sensorText}>LG</Text>
      </View>
    );
  }
  return (
    <View style={styles.airQualityVisual}>
      <View style={styles.airQualityDot} />
    </View>
  );
}



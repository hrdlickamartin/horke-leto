import { Baloo2_700Bold, Baloo2_800ExtraBold } from '@expo-google-fonts/baloo-2';
import { CourierPrime_700Bold } from '@expo-google-fonts/courier-prime';
import { Nunito_700Bold, Nunito_800ExtraBold } from '@expo-google-fonts/nunito';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { GameScreen } from './src/GameScreen';
import { COLORS } from './src/ui/theme';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({ Baloo2_700Bold, Baloo2_800ExtraBold, CourierPrime_700Bold, Nunito_700Bold, Nunito_800ExtraBold });
  const ready = fontsLoaded || !!fontError;
  return (
    <View style={styles.container}>
      {ready ? <GameScreen /> : null}
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.hlubina,
  },
});

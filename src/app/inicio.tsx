import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { ink, WelcomeFrame } from '@/components/welcome-frame';

export default function Inicio() {
  return (
    <WelcomeFrame>
      <Text accessibilityRole="header" style={{ fontSize: 38, fontWeight: '700', color: ink, marginVertical: 18 }}>Inicio</Text>
      <Text style={{ color: ink }}>Has entrado al menú de prueba.</Text>
      <Pressable accessibilityRole="button" onPress={() => router.dismissTo('/')} style={{ paddingVertical: 16 }}>
        <Text style={{ color: ink, textDecorationLine: 'underline' }}>Volver a la bienvenida</Text>
      </Pressable>
    </WelcomeFrame>
  );
}

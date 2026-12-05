import { GlassView } from 'expo-glass-effect';
import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ink, WelcomeFrame } from '@/components/welcome-frame';

const empty = { first: '', last: '', church: '', password: '' };
const fields = [
  ['first', 'Nombre'], ['last', 'Apellido'], ['church', 'Iglesia (opcional)'], ['password', 'Contraseña'],
] as const;

export default function Welcome() {
  const [values, setValues] = useState(empty);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  function clear() { setValues(empty); setVisible(false); setError(''); }
  function proceed() {
    if (!values.first.trim() || !values.last.trim() || !values.password.trim()) {
      setError('Completa tu nombre, apellido y contraseña de prueba.');
      return;
    }
    Keyboard.dismiss();
    setError('');
    setVisible(false);
    setValues(current => ({ ...current, password: '' }));
    router.push('./inicio');
  }
  return (
    <WelcomeFrame onClear={clear}>
      <View style={s.titleGroup}>
        <Text style={s.welcome}>Bienvenido a</Text>
        <Text accessibilityRole="header" style={s.title}>Services Notes <Text style={s.pencil}>✎</Text></Text>
      </View>
      {fields.map(([key, label]) => (
        <View key={key} style={s.field}>
          <Text style={s.label}>{label}</Text>
          <View style={s.inputFrame}>
            <TextInput accessibilityLabel={label} style={s.input} value={values[key]}
              onChangeText={text => setValues(current => ({ ...current, [key]: text }))}
              secureTextEntry={key === 'password' && !visible} autoCorrect={false}
              autoCapitalize={key === 'password' ? 'none' : 'words'}
              placeholder={key === 'password' ? 'Usa una de prueba' : undefined} placeholderTextColor="#466769"
              onSubmitEditing={key === 'password' ? proceed : undefined} />
            {key === 'password' && <Pressable accessibilityRole="button" accessibilityLabel={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              style={s.toggle} onPress={() => setVisible(!visible)}><Text style={s.toggleText}>{visible ? 'Ocultar' : 'Ver'}</Text></Pressable>}
          </View>
        </View>
      ))}
      {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
      <Pressable accessibilityRole="button" onPress={proceed} style={({ pressed }) => [s.button, pressed && { opacity: 0.8 }]}>
        <GlassView pointerEvents="none" glassEffectStyle="regular" tintColor="#86e4da" style={StyleSheet.absoluteFill} />
        <Text style={s.buttonText}>Continuar →</Text>
      </Pressable>
    </WelcomeFrame>
  );
}
const s = StyleSheet.create({
  titleGroup: { marginTop: 28, marginBottom: 16 },
  welcome: { fontSize: 23, letterSpacing: -0.7, color: ink },
  title: { fontSize: 38, letterSpacing: -1.7, fontWeight: '700', color: ink },
  pencil: { fontSize: 27, fontWeight: '400' },
  field: { marginTop: 11, gap: 5 },
  label: { color: ink, fontSize: 15, fontWeight: '600' },
  inputFrame: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, backgroundColor: '#ffffff50', borderWidth: 1, borderColor: '#ffffffda' },
  input: { flex: 1, minHeight: 45, paddingHorizontal: 14, paddingVertical: 8, fontSize: 17, color: ink },
  toggle: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 13 },
  toggleText: { color: ink, textDecorationLine: 'underline' },
  error: { color: '#782f30', marginTop: 8 },
  button: { marginTop: 22, borderRadius: 30, minHeight: 54, justifyContent: 'center', alignItems: 'center', backgroundColor: '#87e7dd', borderWidth: 1.5, borderColor: '#effffb', overflow: 'hidden' },
  buttonText: { fontSize: 19, fontWeight: '700', color: ink },
});

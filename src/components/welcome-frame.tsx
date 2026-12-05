import { useState, type ReactNode } from 'react';
import { Image, ImageBackground, Keyboard, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const documents = {
  'Política de privacidad': [
    ['Datos del perfil', 'Puedes utilizar datos ficticios. Los campos solo se mantienen en memoria durante esta vista de prueba. La iglesia es opcional.'],
    ['Notas, audio e inteligencia artificial', 'La política definitiva explicará qué contenido permanece en el dispositivo, qué se envía al usar funciones conectadas y durante cuánto tiempo se conserva.'],
    ['Contacto de privacidad', 'Aquí se publicará el contacto del responsable de Services Notes.'],
  ],
  'Términos de uso': [
    ['Uso de la aplicación', 'Esta vista permite probar la bienvenida y la navegación. Las condiciones de uso de las notas y del estudio bíblico se añadirán antes de publicar.'],
    ['Textos bíblicos y licencias', 'Aquí se identificarán las traducciones incluidas, sus fuentes y sus condiciones de uso.'],
  ],
  'Seguridad y datos': [
    ['Permisos del dispositivo', 'Esta demostración no utiliza el micrófono ni las fotos.'],
    ['Eliminar cuenta y datos', 'Esta pantalla no crea una cuenta. Cuando se habiliten cuentas, aquí se explicará cómo solicitar su eliminación.'],
  ],
};
type DocumentTitle = keyof typeof documents;
export const ink = '#093d41';

export function WelcomeFrame({ children, onClear }: { children: ReactNode; onClear?: () => void }) {
  const [document, setDocument] = useState<DocumentTitle | null>(null);
  return (
    <ImageBackground source={require('../../assets/welcome-gradient.png')} resizeMode="stretch" style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled">
            <View style={s.row}>
              <Image accessibilityLabel="Services Notes" source={require('../../assets/sn-mark.png')} style={s.logo} />
              <Text style={s.caption}>Simulación</Text>
            </View>
            {children}
            <View style={s.links}>
              {(Object.keys(documents) as DocumentTitle[]).map(title => (
                <Pressable key={title} accessibilityRole="button" onPress={() => { Keyboard.dismiss(); setDocument(title); }} style={s.link}>
                  <Text style={s.linkText}>{title}</Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
      <Modal visible={document !== null} transparent animationType="fade" onRequestClose={() => setDocument(null)}>
        <View style={s.overlay}>
          <View style={s.sheet} accessibilityViewIsModal>
            <View style={s.row}><Text style={s.caption}>Simulación · Texto de ejemplo</Text>
              <Pressable accessibilityLabel="Cerrar" accessibilityRole="button" onPress={() => setDocument(null)} style={s.close}><Text style={s.closeText}>×</Text></Pressable>
            </View>
            <ScrollView><Text accessibilityRole="header" style={s.sheetTitle}>{document}</Text>
              {document && documents[document].map(([title, detail]) => (
                <View key={title} style={s.paragraph}><Text style={s.heading}>{title}</Text><Text style={s.body}>{detail}</Text></View>
              ))}
              {document === 'Seguridad y datos' && onClear && <Pressable style={s.link} accessibilityRole="button" onPress={() => { onClear(); setDocument(null); }}><Text style={s.linkText}>Borrar campos de prueba</Text></Pressable>}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
}
const s = StyleSheet.create({
  page: { width: '100%', maxWidth: 500, alignSelf: 'center', flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 18 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logo: { width: 46, height: 46, borderRadius: 13 },
  caption: { fontSize: 13, color: '#375c60' },
  links: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 },
  link: { minHeight: 44, paddingHorizontal: 7, justifyContent: 'center' },
  linkText: { color: ink, fontSize: 13, textDecorationLine: 'underline' },
  overlay: { flex: 1, backgroundColor: '#10373b66', justifyContent: 'center', alignItems: 'center', padding: 20 },
  sheet: { width: '100%', maxWidth: 410, maxHeight: '80%', backgroundColor: '#f6fbf9', borderRadius: 26, padding: 22 },
  sheetTitle: { fontSize: 24, fontWeight: '700', color: ink, marginVertical: 12 },
  paragraph: { gap: 4, marginBottom: 16 },
  heading: { fontWeight: '600', color: ink, fontSize: 16 },
  body: { color: ink, lineHeight: 22, fontSize: 15 },
  close: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#e1efeb', alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 25, color: ink },
});

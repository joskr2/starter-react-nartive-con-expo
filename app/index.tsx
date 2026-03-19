import { Host as AndroidHost, Text as AndroidText } from '@expo/ui/jetpack-compose';
import { Host, Text } from '@expo/ui/swift-ui';
import { Stack } from 'expo-router';
import { Platform, Text as RNText, View } from 'react-native';

export default function TestScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <Stack.Screen options={{ title: '@expo/ui Test' }} />

      {Platform.OS === 'ios' && (
        <>
          <RNText style={{ padding: 20, fontSize: 16 }}>SwiftUI Components:</RNText>
          <Host style={{ flex: 1, backgroundColor: '#f0f0f0' }}>
            <Text>Hello from SwiftUI!</Text>
          </Host>
        </>
      )}

      {Platform.OS === 'android' && (
        <>
          <RNText style={{ padding: 20, fontSize: 16 }}>Jetpack Compose Components:</RNText>
          <AndroidHost matchContents>
            <AndroidText>¡Hola desde Jetpack Compose!</AndroidText>
          </AndroidHost>
        </>
      )}
    </View>
  );
}

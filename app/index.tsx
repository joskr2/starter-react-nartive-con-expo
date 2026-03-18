import { Host, Text } from '@expo/ui/swift-ui';
import { Stack } from 'expo-router';
import { Text as RNText, View } from 'react-native';

export default function TestScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <Stack.Screen options={{ title: '@expo/ui Test' }} />

      <RNText style={{ padding: 20, fontSize: 16 }}>Testing @expo/ui SwiftUI components:</RNText>

      <Host style={{ flex: 1, backgroundColor: '#f0f0f0' }}>
        <Text>Hello from SwiftUI!</Text>
      </Host>
    </View>
  );
}

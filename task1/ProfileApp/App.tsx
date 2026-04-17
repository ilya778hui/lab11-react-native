import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { ProfileCard } from './src/components/ProfileCard';
import { ContactSection } from './src/components/ContactSection';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <ProfileCard
          name="John Doe"
          role="Senior React Native Developer"
          bio="Passionate about building cross-platform mobile apps with Expo and React Native."
          avatar="https://randomuser.me/api/portraits/men/1.jpg"
        />
        <ContactSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

// все работает просто я сканировал на телефоне 
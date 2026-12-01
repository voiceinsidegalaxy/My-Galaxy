import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, StatusBar } from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('lang');
  const [lang, setLang] = useState(null);
  const [nickname, setNickname] = useState('');
  const [input, setInput] = useState('');

  const texts = {
    ru: { title: 'Как тебя зовут', next: 'Продолжить', home: 'Главная' },
    en: { title: "What's your name", next: 'Continue', home: 'Home' },
  };

  const t = texts[lang] || texts.ru;

  const handlePress = (action) => {
    action();
  };

  if (screen === 'lang') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.title}>Выбери язык</Text>
        {Object.keys(texts).map((key) => (
          <TouchableOpacity
            key={key}
            style={styles.btn}
            onPress={() => handlePress(() => { setLang(key); setScreen('nick'); })}
            activeOpacity={0.7}
          >
            <Text style={styles.btnText}>
              {key === 'ru' && 'Русский'}
              {key === 'en' && 'English'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  }

  if (screen === 'nick') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.title}>{t.title}</Text>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Никнейм"
          placeholderTextColor="#555"
        />
        <TouchableOpacity
          style={styles.btn}
          onPress={() => handlePress(() => { setNickname(input); setScreen('home'); })}
          activeOpacity={0.7}
        >
          <Text style={styles.btnText}>{t.next}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>{t.home}</Text>
      <Text style={styles.text}>Привет, {nickname}!</Text>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => handlePress(() => setScreen('lang'))}
        activeOpacity={0.7}
      >
        <Text style={styles.btnText}>Сменить язык</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 30, textAlign: 'center' },
  text: { fontSize: 20, color: '#fff', marginBottom: 20, textAlign: 'center' },
  btn: { backgroundColor: '#1C1C1E', padding: 20, borderRadius: 20, marginBottom: 12, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  input: { backgroundColor: '#1C1C1E', padding: 20, borderRadius: 20, color: '#fff', fontSize: 18, textAlign: 'center', marginBottom: 20 },
});

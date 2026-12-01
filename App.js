import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, View, TextInput, Pressable, Alert, StatusBar, KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';

const COLORS = {
  bg: '#000000', card: '#1C1C1E', text: '#FFFFFF', text2: '#8E8E93',
  accent: '#FFD700', danger: '#FF3B30', border: 'rgba(255,255,255,0.05)', borderLight: 'rgba(255,255,255,0.1)'
};

const translations = {
  ru: {
    nicknameTitle: "Как тебя зовут", nicknameSubtitle: "Это имя будет отображаться в профиле",
    nicknamePlaceholder: "Введи никнейм", nicknameNext: "Продолжить",
    homeTitle: "Выбери курс", homeSubtitle: "52 модуля от физики звука до сдачи проекта",
    courseBtn: "Сведение Вокала", courseAction: "Открыть карту курса",
    soon: "Скоро", profileTitle: "Профиль",
    statModules: "Модулей", statCards: "Карточек", statStreak: "Дней подряд",
    achievementsTitle: "Достижения", settingsTitle: "Настройки",
    settingLang: "Язык", settingNickname: "Никнейм", settingReset: "Сбросить прогресс",
    logout: "Сменить аккаунт",
    achFirst: "Первый шаг", achPerfect: "Без ошибок", achMarathon: "Марафонец", achExplorer: "Исследователь",
    confirmReset: "Сбросить весь прогресс?", confirmLogout: "Сменить аккаунт? Все данные будут удалены.",
    langName: "Русский", ok: "OK", cancel: "Отмена"
  },
  en: {
    nicknameTitle: "What's your name", nicknameSubtitle: "This name will appear in your profile",
    nicknamePlaceholder: "Enter nickname", nicknameNext: "Continue",
    homeTitle: "Choose a course", homeSubtitle: "52 modules from sound physics to project delivery",
    courseBtn: "Vocal Mixing", courseAction: "Open course map",
    soon: "Coming soon", profileTitle: "Profile",
    statModules: "Modules", statCards: "Cards", statStreak: "Day streak",
    achievementsTitle: "Achievements", settingsTitle: "Settings",
    settingLang: "Language", settingNickname: "Nickname", settingReset: "Reset progress",
    logout: "Change account",
    achFirst: "First step", achPerfect: "Flawless", achMarathon: "Marathoner", achExplorer: "Explorer",
    confirmReset: "Reset all progress?", confirmLogout: "Change account? All data will be deleted.",
    langName: "English", ok: "OK", cancel: "Cancel"
  }
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('lang');
  const [lang, setLang] = useState(null);
  const [nickname, setNickname] = useState('');
  const [nicknameInput, setNicknameInput] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const t = translations[lang] || translations.ru;

  const selectLang = (newLang) => {
    setLang(newLang);
    setCurrentScreen('nickname');
  };

  const handleNicknameSubmit = () => {
    const trimmed = nicknameInput.trim();
    if (trimmed.length >= 2) {
      setNickname(trimmed);
      setCurrentScreen('home');
    }
  };

  const changeLanguage = () => {
    Alert.alert(t.settingLang, t.confirmLogout, [
      { text: t.cancel, style: 'cancel' },
      { text: t.ok, onPress: () => {
          setLang(null); setNickname(''); setNicknameInput(''); setCurrentScreen('lang');
        }
      }
    ]);
  };

  if (currentScreen === 'lang') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <View style={styles.screen}>
          {Object.keys(translations).map((key) => (
            <Pressable
              key={key}
              style={styles.choiceBtn}
              onPress={() => selectLang(key)}
            >
              <Text style={styles.choiceBtnText}>
                {key === 'ru' && 'Русский'}
                {key === 'en' && 'English'}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    );
  }

  if (currentScreen === 'nickname') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <View style={styles.screen}>
          <Text style={styles.title}>{t.nicknameTitle}</Text>
          <Text style={styles.subtitle}>{t.nicknameSubtitle}</Text>
          <TextInput
            style={styles.input}
            value={nicknameInput}
            onChangeText={setNicknameInput}
            placeholder={t.nicknamePlaceholder}
            placeholderTextColor="#555"
            maxLength={20}
            onSubmitEditing={handleNicknameSubmit}
            returnKeyType="done"
            autoCapitalize="none"
          />
          <Pressable
            style={[styles.actionBtn, nicknameInput.trim().length < 2 && styles.actionBtnDisabled]}
            onPress={handleNicknameSubmit}
            disabled={nicknameInput.trim().length < 2}
          >
            <Text style={styles.actionBtnText}>{t.nicknameNext}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (currentScreen === 'home') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <View style={styles.screen}>
          <View style={styles.topBar}>
            <Pressable style={styles.dawBtn} onPress={() => setModalVisible(true)}>
              <Text style={styles.dawBtnText}>DAW</Text>
            </Pressable>
            <Pressable style={styles.profileIcon} onPress={() => setCurrentScreen('profile')}>
              <Text style={styles.profileIconText}>👤</Text>
            </Pressable>
          </View>
          <Text style={styles.homeTitle}>{t.homeTitle}</Text>
          <Text style={styles.subtitle}>{t.homeSubtitle}</Text>
          <View style={[styles.choiceBtn, styles.selectedCourse]}>
            <Text style={[styles.choiceBtnText, styles.selectedCourseText]}>{t.courseBtn}</Text>
          </View>
          <Pressable style={[styles.actionBtn, styles.actionBtnDisabled]} disabled>
            <Text style={[styles.actionBtnText, styles.actionBtnTextDisabled]}>{t.courseAction}</Text>
          </Pressable>
        </View>

        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
          visible={modalVisible}
        >
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>{t.soon}</Text>
            <Pressable style={styles.modalClose} onPress={() => setModalVisible(false)}>
              <Text style={styles.modalCloseText}>{t.ok}</Text>
            </Pressable>
          </View>
        </Pressable>
      </View>
    );
  }

  if (currentScreen === 'profile') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.headerRow}>
            <Pressable style={styles.backBtn} onPress={() => setCurrentScreen('home')}>
              <Text style={styles.backBtnText}>←</Text>
            </Pressable>
            <Text style={styles.headerTitle}>{t.profileTitle}</Text>
          </View>

          <View style={styles.profileHeader}>
            <View style={styles.avatarLarge}>
              <Text style={styles.avatarText}>👤</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{nickname || 'User'}</Text>
              <Text style={styles.profileLang}>{t.langName}</Text>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>{t.statModules}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>{t.statCards}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>{t.statStreak}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>{t.achievementsTitle}</Text>
          <View style={styles.achievementsGrid}>
            {[t.achFirst, t.achPerfect, t.achMarathon, t.achExplorer].map((name, idx) => (
              <View key={idx} style={styles.achievement}>
                <View style={styles.achievementIcon} />
                <Text style={styles.achievementName}>{name}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>{t.settingsTitle}</Text>
          <View style={styles.settingsList}>
            <Pressable style={styles.settingItem} onPress={changeLanguage}>
              <Text style={styles.settingText}>{t.settingLang}</Text>
              <Text style={styles.settingArrow}>›</Text>
            </Pressable>
          </View>

          <View style={styles.dangerZone}>
            <Pressable style={styles.dangerBtn} onPress={() => {
              setLang(null); setNickname(''); setNicknameInput(''); setCurrentScreen('lang');
            }}>
              <Text style={styles.dangerBtnText}>{t.logout}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scrollContent: { flexGrow: 1, padding: 20 },
  screen: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: COLORS.text, letterSpacing: -0.5, marginBottom: 12 },
  homeTitle: { fontSize: 28, fontWeight: '700', color: COLORS.text, letterSpacing: -0.5, marginBottom: 12 },
  subtitle: { fontSize: 15, color: COLORS.text2, lineHeight: 22, marginBottom: 32 },
  choiceBtn: { width: '100%', padding: 24, marginBottom: 12, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, alignItems: 'center' },
  choiceBtnText: { color: COLORS.text, fontSize: 18, fontWeight: '600' },
  selectedCourse: { borderColor: COLORS.accent, borderWidth: 2 },
  selectedCourseText: { color: COLORS.accent },
  actionBtn: { width: '100%', padding: 18, marginTop: 24, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.85)', alignItems: 'center' },
  actionBtnDisabled: { opacity: 0.4 },
  actionBtnText: { color: '#000', fontSize: 17, fontWeight: '600' },
  actionBtnTextDisabled: { color: '#000' },
  input: { width: '100%', padding: 20, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, color: COLORS.text, fontSize: 18, fontWeight: '500', textAlign: 'center', marginBottom: 24 },
  topBar: { position: 'absolute', top: 20, right: 20, flexDirection: 'row', alignItems: 'center', gap: 10 },
  dawBtn: { paddingVertical: 8, paddingHorizontal: 14, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.borderLight, borderRadius: 12 },
  dawBtnText: { color: COLORS.text, fontSize: 13, fontWeight: '700', letterSpacing: 0.5 },
  profileIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center' },
  profileIconText: { fontSize: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 32, marginTop: 10 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: COLORS.text },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center' },
  backBtnText: { color: COLORS.text, fontSize: 18 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 32 },
  avatarLarge: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 28 },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 22, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  profileLang: { fontSize: 14, color: COLORS.text2 },
  statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 32 },
  statCard: { flex: 1, backgroundColor: COLORS.card, borderRadius: 16, padding: 16, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  statLabel: { fontSize: 11, color: COLORS.text2, textTransform: 'uppercase', letterSpacing: 0.5 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginBottom: 16 },
  achievementsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 32 },
  achievement: { width: '23%', backgroundColor: COLORS.card, borderRadius: 16, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  achievementIcon: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#555', marginBottom: 8 },
  achievementName: { fontSize: 10, color: COLORS.text2, textAlign: 'center', lineHeight: 13 },
  settingsList: { gap: 8, marginBottom: 32 },
  settingItem: { backgroundColor: COLORS.card, borderRadius: 16, paddingVertical: 16, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  settingText: { fontSize: 15, fontWeight: '500', color: COLORS.text },
  settingArrow: { fontSize: 18, color: COLORS.text2 },
  dangerZone: { marginTop: 40, paddingTop: 20, borderTopWidth: 1, borderTopColor: COLORS.borderLight },
  dangerBtn: { width: '100%', padding: 16, borderWidth: 1, borderColor: 'rgba(255,59,48,0.3)', borderRadius: 16, alignItems: 'center' },
  dangerBtnText: { color: COLORS.danger, fontSize: 15, fontWeight: '600' },
  modalOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', alignItems: 'center', justifyContent: 'center' },
  modalBox: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.borderLight, borderRadius: 20, paddingVertical: 32, paddingHorizontal: 40, alignItems: 'center', width: '80%' },
  modalText: { fontSize: 20, fontWeight: '700', color: COLORS.text, marginBottom: 20, letterSpacing: -0.3 },
  modalClose: { paddingVertical: 10, paddingHorizontal: 24, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12 },
  modalCloseText: { color: COLORS.text, fontSize: 14, fontWeight: '600' },
});

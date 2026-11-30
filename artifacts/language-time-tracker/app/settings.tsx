import React, { useEffect, useState, useRef } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, Animated, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { accentOptions } from '@/constants/colors';
import { useSettings } from '@/context/SettingsContext';
import { useTracker } from '@/context/TrackerContext';
import { useVocab } from '@/context/VocabContext';
import { IconButton, uiStyles } from '@/components/TrackerUI';
import { exportLogsAsSpreadsheet } from '@/utils/csvExport';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';

const SCREEN_WIDTH = Dimensions.get('window').width;

const presetHexes: Record<string, string> = {
  coral: '#FF6B6B', ocean: '#4DABF7', violet: '#9775FA', mint: '#69DB7C', amber: '#FFC034', rose: '#F06595'
};

export default function SettingsScreen() {
  const slideAnim = useRef(new Animated.Value(SCREEN_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 350, 
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      })
    ]).start();
  }, [slideAnim, fadeAnim]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: SCREEN_WIDTH,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      })
    ]).start(() => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    });
  };

  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { accent, themeMode, customBg, customCard, customText, setAccent, setThemeMode, setCustomThemeColors } = useSettings();
  const { logs, importLogs, clearAllLogs } = useTracker();

  const { knownWordsList, unknownWordsList, nonWordsList, favorites } = useVocab();

  const [hexAccent, setHexAccent] = useState(presetHexes[accent] || accent);
  const [hexBg, setHexBg] = useState(customBg);
  const [hexCard, setHexCard] = useState(customCard);
  const [hexText, setHexText] = useState(customText);
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    setHexAccent(presetHexes[accent] || accent);
  }, [accent]);

  const handleExport = async () => {
    try {
      setExporting(true);
      await exportLogsAsSpreadsheet(logs);
    } catch {
    } finally {
      setExporting(false);
    }
  };

  const handleImport = async () => {
    try {
      setImporting(true);
      const result = await DocumentPicker.getDocumentAsync({
        type: ['text/csv', 'text/comma-separated-values', '*/*'],
        copyToCacheDirectory: true,
      });

      if (result.canceled || !result.assets || result.assets.length === 0) return;

      const fileUri = result.assets[0].uri;
      let fileString = '';

      if (Platform.OS === 'web') {
         const response = await fetch(fileUri);
         fileString = await response.text();
      } else {
         fileString = await FileSystem.readAsStringAsync(fileUri, {
           encoding: FileSystem.EncodingType.UTF8,
         });
      }

      importLogs(fileString);
      Alert.alert("Success", "Logs imported successfully!");
    } catch (e) {
      Alert.alert("Import Failed", "Could not read the file.");
    } finally {
      setImporting(false);
    }
  };

  const handleDeleteAll = () => {
    if (Platform.OS === 'web') {
       const confirmed = window.confirm("Are you absolutely sure you want to delete all your tracking history? This cannot be undone.");
       if (confirmed) {
         clearAllLogs();
         alert("All logs have been cleared.");
       }
       return;
    }

    Alert.alert(
      "Delete All Logs",
      "Are you absolutely sure you want to delete all your tracking history? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete All",
          style: "destructive",
          onPress: () => {
            clearAllLogs();
            Alert.alert("Deleted", "All logs have been cleared.");
          }
        }
      ]
    );
  };

  const handleDownloadList = async (filename: string, data: string[]) => {
    if (Platform.OS === 'web') {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }

    try {
      const fileUri = `${FileSystem.documentDirectory}${filename}`;
      await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(data, null, 2));

      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
        await Sharing.shareAsync(fileUri, {
          mimeType: 'application/json',
          dialogTitle: `Download ${filename}`,
        });
      } else {
        Alert.alert("Error", "Sharing is not available on this device.");
      }
    } catch (error) {
      console.error("Error exporting file:", error);
      Alert.alert("Export Failed", "Could not download the list.");
    }
  };

  const handleResetVocab = () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm("Are you sure you want to permanently delete all vocabulary progress? This cannot be undone.");
      if (confirmed) {
        alert("Reset initiated. Please restart or refresh the app to clear all states.");
      }
      return;
    }

    Alert.alert(
      "Reset Vocabulary Progress",
      "Are you sure you want to permanently erase all word progress? This cannot be undone and will clear your save files.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Reset", 
          style: "destructive",
          onPress: async () => {
            try {
              const filesToReset = [
                'manual_saved_log.json',
                'manual_unknown_log.json',
                'manual_non_word_log.json'
              ];

              for (const file of filesToReset) {
                await FileSystem.writeAsStringAsync(
                  `${FileSystem.documentDirectory}${file}`, 
                  '[]'
                );
              }

              await FileSystem.writeAsStringAsync(
                `${FileSystem.documentDirectory}session_save.json`, 
                '{}'
              );

              Alert.alert("Success", "Vocabulary progress files reset. You may need to restart the app to see all changes.");
            } catch (error) {
              console.error("Error resetting progress:", error);
              Alert.alert("Error", "Failed to reset vocabulary files.");
            }
          }
        }
      ]
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.4)', opacity: fadeAnim }]} />

      <Animated.View 
        style={{ 
          flex: 1, 
          transform: [{ translateX: slideAnim }],
        }}
        renderToHardwareTextureAndroid={true}
        shouldRasterizeIOS={true}
      >
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[uiStyles.scrollContent, { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 34 }, Platform.OS === 'web' && uiStyles.webTop]}
          >
            <View style={styles.header}>
              <View>
                <Text style={[styles.eyebrow, { color: colors.primary }]}>PERSONALISE INTRACK</Text>
                <Text style={[styles.title, { color: colors.foreground }]}>Settings</Text>
                <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Tune the colour and contrast to match your practice.</Text>
              </View>
              <IconButton icon="x" accessibilityLabel="Close settings" onPress={handleClose} />
            </View>

            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.cardHeading}>
                <View style={[styles.headingIcon, { backgroundColor: colors.accent }]}>
                  <Feather name="sun" size={17} color={colors.primary} />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Colour scheme</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>Choose the accent used across InTrack.</Text>
                </View>
              </View>
              <View style={styles.accentGrid}>
                {accentOptions.map((option) => {
                  const selected = option.value === accent;
                  return (
                    <Pressable
                      key={option.value}
                      onPress={() => setAccent(option.value)}
                      style={[styles.accentOption, { backgroundColor: selected ? colors.accent : colors.background, borderColor: selected ? option.color : colors.border }]}
                    >
                      <View style={[styles.accentSwatch, { backgroundColor: option.color }]} />
                      <Text style={[styles.accentLabel, { color: colors.foreground }]}>{option.label}</Text>
                      {selected ? <Feather name="check" size={14} color={option.color} /> : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.cardHeading}>
                <View style={[styles.headingIcon, { backgroundColor: colors.accent }]}>
                  <Feather name="moon" size={17} color={colors.primary} />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Theme Shade</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>Select your preferred interface background.</Text>
                </View>
              </View>

              <View style={styles.themeGrid}>
                {([
                  { id: 'light', label: 'Light', icon: 'sun' },
                  { id: 'dark', label: 'Dark', icon: 'moon' },
                  { id: 'midnight', label: 'Midnight', icon: 'cloud-lightning' },
                  { id: 'custom', label: 'Custom', icon: 'sliders' } 
                ] as const).map((theme) => {
                   const isActive = themeMode === theme.id;
                   return (
                     <Pressable 
                       key={theme.id}
                       onPress={() => setThemeMode(theme.id as any)}
                       style={[styles.themeOption, { backgroundColor: isActive ? colors.muted : colors.background, borderColor: isActive ? colors.foreground : colors.border }]}
                     >
                       <Feather name={theme.icon} size={15} color={colors.foreground} />
                       <Text style={[styles.accentLabel, { color: colors.foreground, flex: 0 }]}>{theme.label}</Text>
                     </Pressable>
                   );
                })}
              </View>

              {themeMode === 'custom' && (
                <View style={[styles.customMenu, { borderColor: colors.border, backgroundColor: colors.background }]}>
                  <Text style={[styles.cardTitle, { color: colors.foreground, marginBottom: 12 }]}>Custom Parameters</Text>

                  {[
                    { label: 'Accent Hex:', value: hexAccent, setVal: setHexAccent, type: 'accent' },
                    { label: 'Background:', value: hexBg, setVal: setHexBg, type: 'bg' },
                    { label: 'Card Hex:', value: hexCard, setVal: setHexCard, type: 'card' },
                    { label: 'Text Hex:', value: hexText, setVal: setHexText, type: 'text' }
                  ].map((input, idx) => (
                    <View key={idx} style={styles.customColorRow}>
                      <Text style={[styles.accentLabel, { color: colors.foreground }]}>{input.label}</Text>
                      <TextInput
                        value={input.value}
                        onChangeText={(text) => {
                          input.setVal(text);
                          if (/^#([0-9A-F]{3}){1,2}$/i.test(text)) {
                             if (input.type === 'accent') setAccent(text);
                             if (input.type === 'bg') setCustomThemeColors({ bg: text });
                             if (input.type === 'card') setCustomThemeColors({ card: text });
                             if (input.type === 'text') setCustomThemeColors({ text: text });
                          }
                        }}
                        placeholder="#FFFFFF"
                        placeholderTextColor={colors.mutedForeground}
                        style={[styles.customColorInput, { color: colors.foreground, borderColor: colors.border }]}
                        maxLength={7}
                        autoCapitalize="characters"
                      />
                    </View>
                  ))}
                </View>
              )}
            </View>

            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Pressable style={styles.cardHeading} onPress={handleExport} disabled={exporting}>
                <View style={[styles.headingIcon, { backgroundColor: colors.accent }]}>
                  <Feather name="download" size={17} color={colors.primary} />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Export Logs</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>
                    {exporting ? 'Generating file...' : 'Download a CSV spreadsheet of your tracked time.'}
                  </Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Pressable>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Pressable style={styles.cardHeading} onPress={handleImport} disabled={importing}>
                <View style={[styles.headingIcon, { backgroundColor: colors.accent }]}>
                  <Feather name="upload" size={17} color={colors.primary} />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Import Logs</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>
                    {importing ? 'Reading file...' : 'Restore logs from a previously exported CSV file.'}
                  </Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Pressable>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Pressable style={styles.cardHeading} onPress={handleDeleteAll}>
                <View style={[styles.headingIcon, { backgroundColor: '#F56B5D22' }]}>
                  <Feather name="trash-2" size={17} color="#F56B5D" />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Delete all logs</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>Permanently erase all tracking history.</Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Pressable>
            </View>

            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Pressable style={styles.cardHeading} onPress={() => handleDownloadList('manual_saved_log.json', knownWordsList)}>
                <View style={[styles.headingIcon, { backgroundColor: colors.accent }]}>
                  <Feather name="download" size={17} color={colors.primary} />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Export Known</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>Download list of words you know.</Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Pressable>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Pressable style={styles.cardHeading} onPress={() => handleDownloadList('manual_unknown_log.json', unknownWordsList)}>
                <View style={[styles.headingIcon, { backgroundColor: colors.accent }]}>
                  <Feather name="download" size={17} color={colors.primary} />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Export Unknown</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>Download list of words you don't know.</Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Pressable>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Pressable style={styles.cardHeading} onPress={() => handleDownloadList('manual_non_word_log.json', nonWordsList)}>
                <View style={[styles.headingIcon, { backgroundColor: colors.accent }]}>
                  <Feather name="download" size={17} color={colors.primary} />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Export Ignored</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>Download list of non-words.</Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Pressable>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Pressable style={styles.cardHeading} onPress={() => handleDownloadList('favorites.json', favorites)}>
                <View style={[styles.headingIcon, { backgroundColor: colors.accent }]}>
                  <Feather name="heart" size={17} color={colors.primary} />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Export Favorites</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>Download your favorited words.</Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Pressable>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Pressable style={styles.cardHeading} onPress={handleResetVocab}>
                <View style={[styles.headingIcon, { backgroundColor: '#F56B5D22' }]}>
                  <Feather name="trash-2" size={17} color="#F56B5D" />
                </View>
                <View style={styles.headingCopy}>
                  <Text style={[styles.cardTitle, { color: colors.foreground }]}>Reset vocabulary</Text>
                  <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>Permanently erase all word progress.</Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Pressable>
            </View>

          </ScrollView>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  // Add paddingRight to gently push the close button inward
  header: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 28, paddingRight: 16 },
  eyebrow: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1.4, marginBottom: 7 },
  // ... rest of your styles
  title: { fontFamily: 'Inter_700Bold', fontSize: 30, letterSpacing: -0.8 },
  subtitle: { fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 20, marginTop: 8, maxWidth: 280 },
  card: { borderRadius: 20, borderWidth: 1, marginBottom: 14, padding: 16 },
  cardHeading: { alignItems: 'center', flexDirection: 'row', gap: 11 },
  headingIcon: { alignItems: 'center', borderRadius: 12, height: 34, justifyContent: 'center', width: 34 },
  headingCopy: { flex: 1 },
  cardTitle: { fontFamily: 'Inter_700Bold', fontSize: 16 },
  cardHint: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 16, marginTop: 3 },
  divider: { height: 1, width: '100%', marginVertical: 14 },
  accentGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 17 },
  accentOption: { alignItems: 'center', borderRadius: 13, borderWidth: 1, flexDirection: 'row', gap: 8, minWidth: '47%', paddingHorizontal: 10, paddingVertical: 10 },
  accentSwatch: { borderRadius: 8, height: 16, width: 16 },
  accentLabel: { flex: 1, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  themeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 17 },
  themeOption: { alignItems: 'center', borderRadius: 13, borderWidth: 1, minWidth: '47%', flex: 1, flexDirection: 'row', gap: 8, justifyContent: 'center', paddingVertical: 12 },
  customMenu: { marginTop: 14, padding: 14, borderRadius: 14, borderWidth: 1 },
  customColorRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  customColorInput: { fontFamily: 'Inter_600SemiBold', fontSize: 13, minWidth: 90, textAlign: 'center', borderWidth: 1, borderRadius: 8, paddingVertical: 6, paddingHorizontal: 10 },
});
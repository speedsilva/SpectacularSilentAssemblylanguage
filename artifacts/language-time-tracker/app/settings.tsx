import React, { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { accentOptions } from '@/constants/colors';
import { useSettings } from '@/context/SettingsContext';
import { useTracker } from '@/context/TrackerContext';
import { IconButton, uiStyles } from '@/components/TrackerUI';
import { exportLogsAsSpreadsheet } from '@/utils/csvExport';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { accent, isDark, setAccent, setThemeMode } = useSettings();
  const { logs, importLogs, clearAllLogs } = useTracker();
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      await exportLogsAsSpreadsheet(logs);
    } catch {
      // Handle or ignore error if cancelled/failed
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

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        style={{ backgroundColor: colors.background }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          uiStyles.scrollContent,
          {
            paddingTop: insets.top + 18,
            paddingBottom: insets.bottom + 34,
            backgroundColor: colors.background,
          },
          Platform.OS === 'web' && uiStyles.webTop,
        ]}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>
              PERSONALISE INTRACK
            </Text>

            <Text style={[styles.title, { color: colors.foreground }]}>
              Settings
            </Text>

            <Text
              style={[
                styles.subtitle,
                { color: colors.mutedForeground },
              ]}
            >
              Tune the colour and contrast to match your practice.
            </Text>
          </View>

          <IconButton
            icon="x"
            accessibilityLabel="Close settings"
            onPress={handleBack}
          />
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.cardHeading}>
            <View
              style={[
                styles.headingIcon,
                { backgroundColor: colors.accent },
              ]}
            >
              <Feather
                name="sun"
                size={17}
                color={colors.primary}
              />
            </View>

            <View style={styles.headingCopy}>
              <Text
                style={[
                  styles.cardTitle,
                  { color: colors.foreground },
                ]}
              >
                Colour scheme
              </Text>

              <Text
                style={[
                  styles.cardHint,
                  { color: colors.mutedForeground },
                ]}
              >
                Choose the accent used across InTrack.
              </Text>
            </View>
          </View>

          <View style={styles.accentGrid}>
            {accentOptions.map((option) => {
              const selected = option.value === accent;

              return (
                <Pressable
                  key={option.value}
                  testID={`accent-${option.value}`}
                  accessibilityLabel={`${option.label} colour scheme`}
                  onPress={() => setAccent(option.value)}
                  style={[
                    styles.accentOption,
                    {
                      backgroundColor: selected
                        ? colors.accent
                        : colors.background,
                      borderColor: selected
                        ? option.color
                        : colors.border,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.accentSwatch,
                      { backgroundColor: option.color },
                    ]}
                  />

                  <Text
                    style={[
                      styles.accentLabel,
                      { color: colors.foreground },
                    ]}
                  >
                    {option.label}
                  </Text>

                  {selected ? (
                    <Feather
                      name="check"
                      size={14}
                      color={option.color}
                    />
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.cardHeading}>
            <View
              style={[
                styles.headingIcon,
                { backgroundColor: colors.accent },
              ]}
            >
              <Feather
                name={isDark ? 'moon' : 'sun'}
                size={17}
                color={colors.primary}
              />
            </View>

            <View style={styles.headingCopy}>
              <Text
                style={[
                  styles.cardTitle,
                  { color: colors.foreground },
                ]}
              >
                Dark mode
              </Text>

              <Text
                style={[
                  styles.cardHint,
                  { color: colors.mutedForeground },
                ]}
              >
                {isDark
                  ? 'InTrack is using its dark palette.'
                  : 'InTrack is using its light palette.'}
              </Text>
            </View>

            <Switch
              accessibilityLabel="Dark mode"
              testID="Dark mode"
              value={isDark}
              onValueChange={(value) =>
                setThemeMode(value ? 'dark' : 'light')
              }
              trackColor={{
                false: colors.muted,
                true: colors.primary,
              }}
              thumbColor={
                isDark
                  ? colors.primaryForeground
                  : colors.card
              }
              ios_backgroundColor={colors.muted}
            />
          </View>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          {/* EXPORT LOGS */}
          <Pressable
            style={styles.cardHeading}
            onPress={handleExport}
            disabled={exporting}
          >
            <View
              style={[
                styles.headingIcon,
                { backgroundColor: colors.accent },
              ]}
            >
              <Feather
                name="download"
                size={17}
                color={colors.primary}
              />
            </View>

            <View style={styles.headingCopy}>
              <Text style={[styles.cardTitle, { color: colors.foreground }]}>
                Export Logs
              </Text>
              <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>
                {exporting
                  ? 'Generating file...'
                  : 'Download a CSV spreadsheet of your tracked time.'}
              </Text>
            </View>

            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
          </Pressable>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          {/* IMPORT LOGS */}
          <Pressable
            style={styles.cardHeading}
            onPress={handleImport}
            disabled={importing}
          >
            <View
              style={[
                styles.headingIcon,
                { backgroundColor: colors.accent },
              ]}
            >
              <Feather
                name="upload"
                size={17}
                color={colors.primary}
              />
            </View>

            <View style={styles.headingCopy}>
              <Text style={[styles.cardTitle, { color: colors.foreground }]}>
                Import Logs
              </Text>
              <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>
                {importing
                  ? 'Reading file...'
                  : 'Restore logs from a previously exported CSV file.'}
              </Text>
            </View>

            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
          </Pressable>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          {/* DELETE ALL LOGS */}
          <Pressable
            style={styles.cardHeading}
            onPress={handleDeleteAll}
          >
            <View
              style={[
                styles.headingIcon,
                { backgroundColor: '#F56B5D22' },
              ]}
            >
              <Feather
                name="trash-2"
                size={17}
                color="#F56B5D"
              />
            </View>

            <View style={styles.headingCopy}>
              <Text style={[styles.cardTitle, { color: colors.foreground }]}>
                Delete all logs
              </Text>
              <Text style={[styles.cardHint, { color: colors.mutedForeground }]}>
                Permanently erase all tracking history.
              </Text>
            </View>

            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  eyebrow: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    letterSpacing: 1.4,
    marginBottom: 7,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 30,
    letterSpacing: -0.8,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
    maxWidth: 280,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 14,
    padding: 16,
  },
  cardHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 11,
  },
  headingIcon: {
    alignItems: 'center',
    borderRadius: 12,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  headingCopy: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
  },
  cardHint: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 3,
  },
  divider: {
    height: 1,
    width: '100%',
    marginVertical: 14,
  },
  accentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 17,
  },
  accentOption: {
    alignItems: 'center',
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    minWidth: '47%',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  accentSwatch: {
    borderRadius: 8,
    height: 16,
    width: 16,
  },
  accentLabel: {
    flex: 1,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },
});
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import {
  ActivityType,
  formatClock,
  formatCompactDuration,
  formatLogDate,
  getActivityType,
  getFlagStripes,
  getLanguageColor,
  getLanguageName,
  ImportedLog,
} from '@/context/TrackerContext';
import { activityColors } from '@/constants/colors';

export function ScreenHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  const colors = useColors();
  return (
    <View style={styles.headerRow}>
      <View style={styles.headerCopy}>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>{eyebrow}</Text>
        <Text style={[styles.screenTitle, { color: colors.foreground }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>{subtitle}</Text>
        ) : null}
      </View>
      {action}
    </View>
  );
}

export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
}: {
  icon: keyof typeof Feather.glyphMap;
  onPress: () => void;
  accessibilityLabel: string;
}) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      testID={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.iconButton,
        { backgroundColor: colors.card, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <Feather name={icon} size={19} color={colors.foreground} />
    </Pressable>
  );
}

export function PrimaryButton({
  label,
  onPress,
  icon = 'plus',
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  icon?: keyof typeof Feather.glyphMap;
  disabled?: boolean;
}) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      testID={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        { backgroundColor: colors.primary },
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      <Feather name={icon} size={18} color={colors.primaryForeground} />
      <Text style={[styles.primaryButtonText, { color: colors.primaryForeground }]}>{label}</Text>
    </Pressable>
  );
}

export function LoadingState() {
  const colors = useColors();
  return (
    <View style={styles.loadingState}>
      <ActivityIndicator color={colors.primary} />
      <Text style={[styles.bodyText, { color: colors.mutedForeground }]}>Loading your practice history…</Text>
    </View>
  );
}

export function ActivityPill({ type, label }: { type: ActivityType; label?: string }) {
  const colors = useColors();
  const typeColor = activityColors[type];
  return (
    <View style={[styles.activityPill, { backgroundColor: `${typeColor}1A` }]}>
      <View style={[styles.pillDot, { backgroundColor: typeColor }]} />
      <Text style={[styles.activityPillText, { color: colors.foreground }]}>{label ?? type}</Text>
    </View>
  );
}

export function LanguagePill({ code }: { code: string }) {
  const colors = useColors();
  const languageColor = getLanguageColor(code);
  return (
    <View style={[styles.languagePill, { backgroundColor: `${languageColor}18` }]}>
      <Text style={[styles.languagePillText, { color: languageColor }]}>
        {code.toUpperCase()}
      </Text>
      <Text style={[styles.languageName, { color: colors.mutedForeground }]}>
        {getLanguageName(code)}
      </Text>
    </View>
  );
}

export function LogRow({
  log,
  onDelete,
  onEdit,
  onPlay,
  compact = false,
}: {
  log: ImportedLog;
  onDelete?: () => void;
  onEdit?: () => void;
  onPlay?: () => void;
  compact?: boolean;
}) {
  const colors = useColors();
  const types = (log.activityTypes?.filter((value): value is ActivityType =>
    value in activityColors,
  ) ?? [getActivityType(log.activityName)]);
  const type = types[0] ?? getActivityType(log.activityName);
  const typeLabel = types.join(' + ');
  const stripes = getFlagStripes(log.languageCode);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Edit ${log.activityName}`}
      testID={`edit-${log.id}`}
      onPress={onEdit}
      disabled={!onEdit}
      style={({ pressed }) => [
        styles.logRow,
        { backgroundColor: colors.card, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      {/* Flag coloured vertical bar */}
      <View style={styles.flagMarker}>
        {stripes.map((stripeColor, index) => (
          <View key={index} style={{ flex: 1, backgroundColor: stripeColor }} />
        ))}
      </View>

      <View style={styles.logMain}>
        <View style={styles.logTopLine}>
          <Text numberOfLines={1} style={[styles.logName, { color: colors.foreground }]}>
            {log.activityName}
          </Text>
          <Text style={[styles.logDuration, { color: colors.foreground }]}>
            {formatCompactDuration(log.durationMs)}
          </Text>
        </View>
        <View style={styles.logMeta}>
          <Text style={[styles.logDate, { color: colors.mutedForeground }]}>
            {formatLogDate(log.attributedDate)} · {formatClock(log.startTime)}
          </Text>
          <ActivityPill type={type} label={typeLabel} />
        </View>
        {!compact && log.nickname ? (
          <Text numberOfLines={1} style={[styles.logNote, { color: colors.mutedForeground }]}>
            {log.nickname}
          </Text>
        ) : null}
      </View>

      <View style={styles.actionGroup}>
        {onPlay ? (
          <Pressable
            accessibilityLabel={`Re-log ${log.activityName}`}
            testID={`play-${log.id}`}
            onPress={(e) => {
              e.stopPropagation();
              onPlay();
            }}
            hitSlop={8}
            style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
          >
            <Feather name="play" size={16} color={colors.primary} />
          </Pressable>
        ) : null}
        {onDelete ? (
          <Pressable
            accessibilityLabel={`Delete ${log.activityName}`}
            testID={`delete-${log.id}`}
            onPress={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            hitSlop={8}
            style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
          >
            <Feather name="trash-2" size={16} color={colors.mutedForeground} />
          </Pressable>
        ) : null}
      </View>
    </Pressable>
  );
}

export function SectionTitle({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  const colors = useColors();
  return (
    <View style={styles.sectionTitleRow}>
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{title}</Text>
      {action}
    </View>
  );
}

export function ActivityLegend() {
  const colors = useColors();
  return (
    <View style={styles.legendWrap}>
      {(Object.keys(activityColors) as ActivityType[]).map((type) => (
        <View key={type} style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: activityColors[type] }]} />
          <Text style={[styles.legendText, { color: colors.mutedForeground }]}>{type}</Text>
        </View>
      ))}
    </View>
  );
}

export const uiStyles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 20, paddingBottom: 118 },
  webTop: { paddingTop: 67 },
  webBottom: { paddingBottom: 34 },
});

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 26,
  },
  headerCopy: { flex: 1, paddingRight: 12 },
  eyebrow: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  screenTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 30,
    letterSpacing: -0.8,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.72, transform: [{ scale: 0.97 }] },
  disabled: { opacity: 0.45 },
  primaryButton: {
    minHeight: 52,
    borderRadius: 17,
    flexDirection: 'row',
    gap: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  primaryButtonText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
  },
  loadingState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  bodyText: { fontFamily: 'Inter_400Regular', fontSize: 14 },
  activityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 9,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  pillDot: { width: 5, height: 5, borderRadius: 3 },
  activityPillText: { fontFamily: 'Inter_600SemiBold', fontSize: 10 },
  languagePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  languagePillText: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 0.6 },
  languageName: { fontFamily: 'Inter_500Medium', fontSize: 11 },
  logRow: {
    minHeight: 82,
    borderRadius: 17,
    borderWidth: 1,
    padding: 13,
    flexDirection: 'row',
    gap: 11,
    marginBottom: 10,
  },
  flagMarker: {
    width: 5,
    borderRadius: 3,
    marginVertical: 2,
    overflow: 'hidden',
    flexDirection: 'column',
  },
  logMain: { flex: 1, minWidth: 0 },
  logTopLine: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  logName: { flex: 1, fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  logDuration: { fontFamily: 'Inter_700Bold', fontSize: 13 },
  logMeta: { alignItems: 'center', flexDirection: 'row', gap: 8, marginTop: 7 },
  logDate: { fontFamily: 'Inter_400Regular', fontSize: 11, flex: 1 },
  logNote: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 7 },
  actionGroup: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionButton: { padding: 6 },
  sectionTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: { fontFamily: 'Inter_700Bold', fontSize: 18, letterSpacing: -0.2 },
  legendWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 12 },
  legendItem: { alignItems: 'center', flexDirection: 'row', gap: 5 },
  legendDot: { width: 7, height: 7, borderRadius: 4 },
  legendText: { fontFamily: 'Inter_500Medium', fontSize: 11 },
});
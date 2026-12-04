import {StyleSheet} from 'react-native';

import type {Theme} from '../../../../utils/types';

// Theme-aware warm amber palette for the recommended (Balanced) card.
const LIGHT_RECOMMENDED_BG = '#F5DBBC'; // Color/yellow/subtle
const LIGHT_RECOMMENDED_BORDER = '#8C5623'; // Darkened warm amber for >=4.5:1 badge & border contrast
const LIGHT_RECOMMENDED_BADGE_TEXT = '#F8F1E2'; // Color/yellow/mute

const DARK_RECOMMENDED_BG = '#2A1F14'; // Warm espresso-amber surface for high contrast with #FFFFFF text
const DARK_RECOMMENDED_BORDER = '#D99B58'; // Warm amber accent border / active radio / badge
const DARK_RECOMMENDED_BADGE_TEXT = '#1A1108';

export const createStyles = (
  theme: Theme,
  selected: boolean,
  recommended: boolean,
) => {
  const recommendedBg = theme.dark ? DARK_RECOMMENDED_BG : LIGHT_RECOMMENDED_BG;
  const recommendedBorder = theme.dark
    ? DARK_RECOMMENDED_BORDER
    : LIGHT_RECOMMENDED_BORDER;
  const recommendedBadgeText = theme.dark
    ? DARK_RECOMMENDED_BADGE_TEXT
    : LIGHT_RECOMMENDED_BADGE_TEXT;

  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.ml,
      borderRadius: theme.radius.l,
      borderWidth: recommended ? theme.stroke.sm : 0,
      borderColor: recommended ? recommendedBorder : 'transparent',
      backgroundColor: recommended ? recommendedBg : theme.colors.background,
      marginBottom: theme.spacing.s,
      // Card drop shadow — Figma "Subtle Shadow" 0/2/4 8% black.
      shadowColor: theme.colors.shadow,
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.08,
      shadowRadius: 2,
      elevation: 2,
    },
    radio: {
      // 16×16 ring, active variant: 1.5px warm-amber border + 8px inner dot.
      // Default: 1px light-grey border.
      width: 16,
      height: 16,
      borderRadius: 16,
      borderWidth: selected ? 1.5 : 1,
      borderColor: selected ? recommendedBorder : theme.colors.outlineVariant,
      backgroundColor: recommended ? recommendedBg : theme.colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioDot: {
      width: 8,
      height: 8,
      borderRadius: 8,
      backgroundColor: recommendedBorder,
    },
    body: {
      flex: 1,
      gap: theme.spacing.xs,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.s,
    },
    title: {
      ...theme.typography.titleS,
      color: theme.colors.onBackground,
    },
    subtitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
    subtitle: {
      ...theme.typography.captionS,
      color: theme.colors.onBackground,
      opacity: 0.7,
    },
    badge: {
      paddingHorizontal: theme.spacing.s,
      paddingVertical: theme.spacing.xxs,
      borderRadius: theme.radius.xs,
      backgroundColor: recommendedBorder,
    },
    badgeText: {
      ...theme.typography.captionM,
      fontWeight: '500',
      color: recommendedBadgeText,
    },
  });
};

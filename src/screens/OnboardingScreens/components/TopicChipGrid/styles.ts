import {StyleSheet} from 'react-native';

import type {Theme} from '../../../../utils/types';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      width: '100%',
      maxWidth: 362,
      alignSelf: 'center',
      rowGap: theme.spacing.s,
    },
    cell: {
      // Responsive 2-column cell: matches 177px Figma proportions on wider
      // screens, fits inside 360dp Android viewports without clipping, and
      // grows vertically past 160px when localized strings wrap.
      width: '48.8%',
      minHeight: 160,
    },
    chip: {
      flex: 1,
      minHeight: 160,
      borderRadius: theme.radius.s,
      backgroundColor: theme.colors.background,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.ml,
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.sm,
    },
    chipElse: {
      backgroundColor: 'transparent',
      borderWidth: theme.stroke.sm,
      borderColor: theme.colors.outline,
    },
    chipSelected: {
      backgroundColor: theme.colors.secondaryContainer,
    },
    label: {
      ...theme.typography.titleS,
      color: theme.colors.onBackground,
      textAlign: 'center',
      width: '100%',
    },
    description: {
      ...theme.typography.bodyS,
      color: theme.colors.onBackground,
      opacity: 0.7,
      textAlign: 'center',
      width: '100%',
    },
    textBlock: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.xs,
      width: '100%',
    },
  });

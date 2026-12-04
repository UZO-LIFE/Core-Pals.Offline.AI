import {StyleSheet} from 'react-native';

import type {Theme} from '../../../utils/types';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    root: {
      flex: 1,
      // Matches OnboardingScaffold canvas (`#F9FAFB` light / `#0E0E0E` dark)
      // so Splash -> Onboarding1 transitions without a grey flash.
      backgroundColor: theme.colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

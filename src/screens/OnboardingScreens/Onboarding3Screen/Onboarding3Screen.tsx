import React from 'react';
import {useWindowDimensions, View} from 'react-native';
import {observer} from 'mobx-react';

import {useTheme} from '../../../hooks';
import {OnboardingScaffold} from '../components/OnboardingScaffold';
import {OnboardingBottomBar} from '../components/OnboardingBottomBar';
import {OnboardingContent} from '../components/OnboardingContent';
import {ItalicAccentTitle} from '../components/ItalicAccentTitle';
import {HighlightText} from '../components/HighlightText';
import {useOnboardingHandlers} from '../useOnboardingHandlers';
import {Screen3Cards} from './Screen3Cards';
import {styles} from './styles';

const MAX_CARDS_WIDTH = 369;
const CARDS_HEIGHT = 217;

export const Onboarding3Screen: React.FC = observer(() => {
  const {l10n, next, goBack} = useOnboardingHandlers(3);
  const {width: windowWidth} = useWindowDimensions();
  const theme = useTheme();
  const cardWidth = Math.min(
    MAX_CARDS_WIDTH,
    Math.max(0, windowWidth - theme.spacing.sm * 2),
  );
  const cardHeight = Math.round((cardWidth * CARDS_HEIGHT) / MAX_CARDS_WIDTH);
  const t = l10n.onboarding;
  return (
    <OnboardingScaffold
      step={3}
      illustration={
        <View
          style={styles.cards}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants">
          <Screen3Cards width={cardWidth} height={cardHeight} />
        </View>
      }
      content={
        <OnboardingContent
          eyebrow={t.screen3.eyebrow}
          title={
            <ItalicAccentTitle
              title={t.screen3.title}
              accent={t.screen3.titleAccent}
            />
          }
          body={
            <HighlightText
              body={t.screen3.body}
              phrases={[t.screen3.highlight]}
            />
          }
        />
      }
      bottomBar={
        <OnboardingBottomBar
          primaryLabel={t.screen3.cta}
          onPrimary={next}
          onBack={goBack}
          backAccessibilityLabel={t.back}
        />
      }
    />
  );
});

/**
 * Onboarding illustration assets.
 *
 * Asset pipeline: Core-Pals D2 SVG assets consumed via
 * `react-native-svg-transformer` and theme-switched at runtime.
 */
import React from 'react';
import type {SvgProps} from 'react-native-svg';

import SplashMarkLight from './splash-mark-light.svg';
import SplashMarkDark from './splash-mark-dark.svg';
import ShieldGlyph from './shield.svg';
import ArrowRightGlyph from './arrow-right.svg';
import HeadphonesGlyph from './headphones.svg';
import Screen3CardsSource from './screen-3-cards-source.svg';

import SmartChatChip from './chip-icons/smart-chat.svg';
import CodingChip from './chip-icons/coding.svg';
import EducationChip from './chip-icons/education.svg';
import RoleplayChip from './chip-icons/roleplay.svg';
import CreativeWritingChip from './chip-icons/creative-writing.svg';

import {useTheme} from '../../hooks';
import type {TopicKey} from '../../store/onboarding/types';

export {
  SplashMarkLight,
  SplashMarkDark,
  ShieldGlyph,
  ArrowRightGlyph,
  HeadphonesGlyph,
  Screen3CardsSource,
};

export const SplashMark: React.FC<SvgProps> = props => {
  const theme = useTheme();
  return React.createElement(
    theme.dark ? SplashMarkDark : SplashMarkLight,
    props,
  );
};

export const Screen1Hero = SplashMark;

type SvgComponent = React.ComponentType<{
  width?: number;
  height?: number;
  fill?: string;
  stroke?: string;
}>;

// Per-topic chip glyphs (screen 5). Indexed by TopicKey. `else` is
// rendered as an outlined-only chip and intentionally has no glyph.
export const topicChipGlyphs: Partial<Record<TopicKey, SvgComponent>> = {
  smartchat: SmartChatChip,
  coding: CodingChip,
  education: EducationChip,
  roleplay: RoleplayChip,
  creative_writing: CreativeWritingChip,
};

import React from 'react';
import Svg, {Circle, G, Path, Rect, Text as SvgText} from 'react-native-svg';

import {useTheme} from '../../../hooks';

const CORE_BLACK = '#0F0F0F';
const CORE_WHITE = '#FAFAFA';
const NEUTRAL_GRAY = '#9CA3AF';
const LIGHT_BORDER = '#D1D5DB';
const DARK_BORDER = '#3F3F46';

/**
 * Copy-free Core-Pals D2 Step 3 illustration matching the 1200×700
 * `screen-3-cards-source.svg` geometry inside the 369×217 onboarding slot.
 */
export const Screen3Cards: React.FC<{width: number; height: number}> = ({
  width,
  height,
}) => {
  const theme = useTheme();
  const darkCardStroke = theme.dark ? DARK_BORDER : undefined;
  const badgeStroke = theme.dark ? DARK_BORDER : CORE_WHITE;

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid meet">
      <G rotation={-6} origin="315, 350">
        <Rect
          x={90}
          y={90}
          width={450}
          height={520}
          rx={38}
          fill={CORE_WHITE}
          stroke={LIGHT_BORDER}
          strokeWidth={3}
        />
        <Rect
          x={185}
          y={155}
          width={260}
          height={350}
          rx={34}
          fill={CORE_BLACK}
        />
        <G transform="translate(276.6 291.6) scale(0.30)">
          <Path
            fill={CORE_WHITE}
            fillRule="evenodd"
            d="M104 40c-35 0-64 29-64 64v48c0 35 29 64 64 64h34l-34-40h0c-13 0-24-11-24-24v-48c0-13 11-24 24-24h0l34-40h-34zm48 0h-34l34 40h0c13 0 24 11 24 24v48c0 13-11 24-24 24h0l-34 40h34c35 0 64-29 64-64v-48c0-35-29-64-64-64z"
          />
          <Path
            fill={CORE_WHITE}
            fillRule="evenodd"
            d="M128 86l42 42-42 42-42-42 42-42z"
          />
        </G>
        <Circle cx={315} cy={535} r={9} fill={NEUTRAL_GRAY} />
      </G>

      <G rotation={6} origin="885, 350">
        <Rect
          x={660}
          y={90}
          width={450}
          height={520}
          rx={38}
          fill={CORE_BLACK}
          stroke={darkCardStroke}
          strokeWidth={darkCardStroke ? 3 : 0}
        />
        <Path
          d="M765 330c35-90 125-120 180-70 55-50 145-20 180 70-35 90-125 120-180 70-55 50-145 20-180-70z"
          fill={CORE_WHITE}
          fillOpacity={0.92}
        />
        <Circle cx={825} cy={340} r={22} fill={CORE_BLACK} />
        <Circle cx={975} cy={340} r={22} fill={CORE_BLACK} />
      </G>

      <Circle
        cx={600}
        cy={350}
        r={46}
        fill={CORE_BLACK}
        stroke={badgeStroke}
        strokeWidth={3}
      />
      <SvgText
        x={600}
        y={365}
        textAnchor="middle"
        fontSize={38}
        fontWeight="700"
        fill={CORE_WHITE}>
        VS
      </SvgText>
    </Svg>
  );
};

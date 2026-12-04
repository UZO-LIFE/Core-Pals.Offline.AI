import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  // Clamped to Figma `3699:23649` 369px maxWidth; Screen3Cards computes exact
  // scaled dimensions from windowWidth to prevent clipping on 360dp devices.
  cards: {
    width: '100%',
    maxWidth: 369,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

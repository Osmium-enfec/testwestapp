import * as Haptics from 'expo-haptics';
export const haptics = {
  tabSwitch: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  answerSelect: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  submit: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
  warn: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),
};

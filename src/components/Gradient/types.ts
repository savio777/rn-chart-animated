import { SharedValue } from 'react-native-reanimated';

export type GradientProps = {
  chartHeight: number;
  chartWidth: number;
  chartMargin: number;
  curvedLine: string;
  animationGradient: SharedValue<{ x: number; y: number }>;
};

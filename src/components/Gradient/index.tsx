import { LinearGradient, Path, Skia } from '@shopify/react-native-skia';
import { GradientProps } from './types';

const Gradient: React.FC<GradientProps> = ({
  chartHeight,
  chartMargin,
  chartWidth,
  curvedLine,
  animationGradient,
}) => {
  const getGradient = (chartLine: string, width: number, height: number) => {
    const gradientAreaSplit = Skia.Path.MakeFromSVGString(chartLine);

    if (gradientAreaSplit) {
      gradientAreaSplit
        .lineTo(width - chartMargin, height)
        .lineTo(chartMargin, height)
        .lineTo(chartMargin, gradientAreaSplit.getPoint(0).y);
    }

    return gradientAreaSplit;
  };

  return (
    <Path path={getGradient(curvedLine!, chartWidth, chartHeight)!} color="red">
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={animationGradient}
        colors={['rgba(234,249,132,0.2)', 'rgba(234,249,132,0)']}
      />
    </Path>
  );
};

export default Gradient;

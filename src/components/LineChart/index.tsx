import { curveBasis, line, scaleLinear, scalePoint } from 'd3';
import { LineChartProps } from './types';
import { Canvas, Path, Skia } from '@shopify/react-native-skia';
import { DataType } from '../../data/data';
import {
  clamp,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import Gradient from '../Gradient';
import XAxisText from '../XAxisText';
import Cursor from '../Cursor';
import {
  Gesture,
  GestureDetector,
  PanGestureHandlerEventPayload,
} from 'react-native-gesture-handler';
import { getYForX, parse } from 'react-native-redash';

const LineChart: React.FC<LineChartProps> = ({
  chartHeight,
  chartMargin,
  chartWidth,
  data,
}) => {
  const animationLine = useSharedValue(0);
  const animationGradient = useSharedValue({ x: 0, y: 0 });
  const cx = useSharedValue(0);
  const cy = useSharedValue(0);

  useEffect(() => {
    animationLine.value = withTiming(1, { duration: 1000 });
    animationGradient.value = withDelay(
      100,
      withTiming({ x: 0, y: chartHeight }, { duration: 5000 }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const xDomain = data.map(dPoint => dPoint.label);

  const xRange = [chartMargin, chartWidth - chartMargin];

  const xSacle = scalePoint().domain(xDomain).range(xRange).padding(0);

  const max = Math.max(...data.map(dPoint => dPoint.value));
  const min = Math.min(...data.map(dPoint => dPoint.value));

  const yDomain = [min, max];
  const yRange = [chartHeight, 0];

  const yScale = scaleLinear().domain(yDomain).range(yRange);

  const curvedLine = line<DataType>()
    .x(dataPoint => xSacle(dataPoint.label)!)
    .y(dataPoint => yScale(dataPoint.value))
    .curve(curveBasis)(data);

  const linePath = Skia.Path.MakeFromSVGString(curvedLine!);

  const path = parse(linePath!.toSVGString());

  const handleGestureEvent = (e: PanGestureHandlerEventPayload) => {
    'worklet';

    const clampValue = clamp(
      e.absoluteX,
      chartMargin,
      chartWidth - chartMargin,
    );

    cx.value = clampValue;
    cy.value = getYForX(path, Math.floor(clampValue))!;
  };

  const pan = Gesture.Pan()
    .onBegin(handleGestureEvent)
    .onChange(handleGestureEvent);

  return (
    <GestureDetector gesture={pan}>
      <Canvas
        style={{
          height: chartHeight,
          width: chartWidth,
          margin: chartMargin,
        }}
      >
        <Path
          path={linePath!}
          style="stroke"
          strokeWidth={4}
          color="#eaf984"
          strokeCap="round"
          start={0}
          end={animationLine}
        />

        <Gradient
          chartHeight={chartHeight}
          chartWidth={chartWidth}
          chartMargin={chartMargin}
          curvedLine={curvedLine!}
          animationGradient={animationGradient}
        />

        {data.map((dataPoint, index) => (
          <XAxisText
            key={dataPoint.label + index}
            x={xSacle(dataPoint.label)!}
            y={chartHeight}
            text={dataPoint.label}
          />
        ))}

        <Cursor cx={cx} cy={cy} />
      </Canvas>
    </GestureDetector>
  );
};

export default LineChart;

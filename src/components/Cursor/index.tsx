import { Circle, Group } from '@shopify/react-native-skia';
import { CursorProps } from './types';

const Cursor: React.FC<CursorProps> = ({ cx, cy }) => {
  return (
    <Group>
      <Circle
        cx={cx}
        cy={cy}
        r={10}
        style="stroke"
        strokeWidth={10}
        color="#eaf984"
      />

      <Circle cx={cx} cy={cy} r={10} style="fill" color="#0d0d0d" />
    </Group>
  );
};

export default Cursor;

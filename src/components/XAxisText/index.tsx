import { Text, useFont } from '@shopify/react-native-skia';

import RobotoRegular from '../../assets/fonts/Roboto-Regular.ttf';

import { XAxisTextProps } from './types';

const XAxisText: React.FC<XAxisTextProps> = ({ x, y, text }) => {
  const font = useFont(RobotoRegular);

  if (!font) {
    return null;
  }

  const fontSize = font.measureText(text);

  return (
    <Text
      x={x - fontSize.width / 2}
      y={y}
      text={text}
      color="white"
      font={font}
    />
  );
};

export default XAxisText;

import React, { useRef, useCallback, forwardRef, useImperativeHandle } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Svg, { G, Path, Text as SvgText, Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { Participante } from '../context/AppContext';

const { width } = Dimensions.get('window');
const WHEEL_SIZE = Math.min(width - 48, 320);
const RADIUS = WHEEL_SIZE / 2;
const CENTER = RADIUS;

export interface WheelRef {
  spin: () => void;
}

interface WheelProps {
  participantes: Participante[];
  onFinish: (participante: Participante) => void;
  isSpinning: boolean;
  setIsSpinning: (v: boolean) => void;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildSlicePath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`,
    'Z',
  ].join(' ');
}

const Wheel = forwardRef<WheelRef, WheelProps>(function Wheel(
  { participantes, onFinish, isSpinning, setIsSpinning },
  ref
) {
  const rotation = useSharedValue(0);
  const currentAngle = useRef(0);

  const sliceAngle = participantes.length > 0 ? 360 / participantes.length : 360;

  const spin = useCallback(() => {
    if (isSpinning || participantes.length < 2) return;
    setIsSpinning(true);

    const extraSpins = 5 + Math.floor(Math.random() * 6);
    const randomAngle = Math.random() * 360;
    const totalRotation = extraSpins * 360 + randomAngle;
    const finalAngle = (currentAngle.current + totalRotation) % 360;
    currentAngle.current = finalAngle;

    rotation.value = withTiming(
      rotation.value + totalRotation,
      {
        duration: 4000 + Math.random() * 1500,
        easing: Easing.out(Easing.cubic),
      },
      (finished) => {
        if (finished) {
          const normalizedAngle = (360 - (finalAngle % 360)) % 360;
          const winnerIndex =
            Math.floor(normalizedAngle / sliceAngle) % participantes.length;
          runOnJS(setIsSpinning)(false);
          runOnJS(onFinish)(participantes[winnerIndex]);
        }
      }
    );
  }, [isSpinning, participantes, sliceAngle, rotation, onFinish, setIsSpinning]);

  useImperativeHandle(ref, () => ({ spin }), [spin]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  if (participantes.length === 0) {
    return (
      <View style={{ width: WHEEL_SIZE, height: WHEEL_SIZE, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={WHEEL_SIZE} height={WHEEL_SIZE}>
          <Circle cx={CENTER} cy={CENTER} r={RADIUS - 2} fill="#111118" stroke="rgba(255,255,255,0.08)" strokeWidth={1} />
        </Svg>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      {/* Pointer — minimal triangle */}
      <View style={styles.pointerContainer}>
        <View style={styles.pointer} />
      </View>

      {/* Animated wheel */}
      <Animated.View style={[{ width: WHEEL_SIZE, height: WHEEL_SIZE }, animatedStyle]}>
        <Svg width={WHEEL_SIZE} height={WHEEL_SIZE}>
          {participantes.map((p, i) => {
            const startAngle = i * sliceAngle;
            const endAngle = startAngle + sliceAngle;
            const midAngle = startAngle + sliceAngle / 2;
            const path = buildSlicePath(CENTER, CENTER, RADIUS - 2, startAngle, endAngle);

            // Posición más cercana al centro para que el texto vaya del centro hacia afuera
            const textPos = polarToCartesian(CENTER, CENTER, RADIUS * 0.35, midAngle);

            // Permitimos bastantes caracteres ya que va hacia el borde
            const maxChars = 15;
            const label =
              p.nombre.length > maxChars
                ? p.nombre.substring(0, maxChars - 1) + '…'
                : p.nombre;

            const fontSize = participantes.length > 16 ? 14 : participantes.length > 10 ? 16 : 20;

            return (
              <G key={p.id}>
                <Path d={path} fill={p.color} stroke="#0A0A0F" strokeWidth={2.5} />
                <SvgText
                  transform={`translate(${textPos.x}, ${textPos.y}) rotate(${midAngle - 90})`}
                  fill="white"
                  fontSize={fontSize}
                  fontWeight="700"
                  textAnchor="start"
                  alignmentBaseline="middle"
                >
                  {label}
                </SvgText>
              </G>
            );
          })}

          {/* Inner ring */}
          <Circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS - 2}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={1}
          />

          {/* Center dot */}
          <Circle cx={CENTER} cy={CENTER} r={16} fill="#0A0A0F" />
          <Circle cx={CENTER} cy={CENTER} r={6} fill="rgba(255,255,255,0.6)" />
        </Svg>
      </Animated.View>
    </View>
  );
});

export default Wheel;

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: WHEEL_SIZE,
    height: WHEEL_SIZE + 20,
  },
  pointerContainer: {
    position: 'absolute',
    top: 0,
    zIndex: 10,
    alignItems: 'center',
  },
  pointer: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 22,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#34D399',
  },
});

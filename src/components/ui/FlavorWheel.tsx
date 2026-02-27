import React, { useMemo, useEffect } from 'react';
import { View } from 'react-native';
import Svg, { Polygon, Line, Text as SvgText, Circle } from 'react-native-svg';
import Animated, { useAnimatedProps, withSpring, useSharedValue } from 'react-native-reanimated';

const AnimatedPolygon = Animated.createAnimatedComponent(Polygon);

interface FlavorWheelProps {
    intensities: {
        acidity: number;
        body: number;
        sweetness: number;
        aroma: number;
        bitterness: number;
    };
    size?: number;
}

const ATTRIBUTES = [
    { key: 'acidity', label: 'חמיצות' },
    { key: 'body', label: 'גוף' },
    { key: 'sweetness', label: 'מתיקות' },
    { key: 'aroma', label: 'ארומה' },
    { key: 'bitterness', label: 'מרירות' },
];

export default function FlavorWheel({ intensities, size = 280 }: FlavorWheelProps) {
    const center = size / 2;
    const radius = (size / 2) * 0.7;

    // Animation values for each point
    const acidityVal = useSharedValue(0);
    const bodyVal = useSharedValue(0);
    const sweetnessVal = useSharedValue(0);
    const aromaVal = useSharedValue(0);
    const bitternessVal = useSharedValue(0);

    useEffect(() => {
        acidityVal.value = withSpring(intensities.acidity || 5);
        bodyVal.value = withSpring(intensities.body || 5);
        sweetnessVal.value = withSpring(intensities.sweetness || 5);
        aromaVal.value = withSpring(intensities.aroma || 5);
        bitternessVal.value = withSpring(intensities.bitterness || 5);
    }, [intensities]);

    const animatedProps = useAnimatedProps(() => {
        const vals = [acidityVal.value, bodyVal.value, sweetnessVal.value, aromaVal.value, bitternessVal.value];
        const points = vals.map((val, i) => {
            const angle = (i * 2 * Math.PI) / ATTRIBUTES.length - Math.PI / 2;
            const normalizedValue = Math.max(1, Math.min(10, val)) / 10;
            const x = center + radius * normalizedValue * Math.cos(angle);
            const y = center + radius * normalizedValue * Math.sin(angle);
            return `${x},${y}`;
        }).join(' ');

        return { points };
    });

    const gridLayout = useMemo(() => {
        return ATTRIBUTES.map((attr, i) => {
            const angle = (i * 2 * Math.PI) / ATTRIBUTES.length - Math.PI / 2;
            const gx = center + radius * Math.cos(angle);
            const gy = center + radius * Math.sin(angle);
            return { gx, gy, label: attr.label, angle };
        });
    }, [size]);

    return (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={size} height={size}>
                {/* Background Grid Circles */}
                {[0.2, 0.4, 0.6, 0.8, 1.0].map((r, i) => (
                    <Polygon
                        key={i}
                        points={gridLayout.map(p => {
                            const x = center + radius * r * Math.cos(p.angle);
                            const y = center + radius * r * Math.sin(p.angle);
                            return `${x},${y}`;
                        }).join(' ')}
                        fill="transparent"
                        stroke="#262626"
                        strokeWidth="1"
                    />
                ))}

                {/* Axis lines */}
                {gridLayout.map((p, i) => (
                    <Line
                        key={i}
                        x1={center}
                        y1={center}
                        x2={p.gx}
                        y2={p.gy}
                        stroke="#262626"
                        strokeWidth="1"
                    />
                ))}

                {/* Animated Primary Data Polygon */}
                <AnimatedPolygon
                    animatedProps={animatedProps}
                    fill="rgba(236,177,118,0.3)"
                    stroke="#ECB176"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />

                {/* Labels */}
                {gridLayout.map((p, i) => {
                    const labelRadius = radius * 1.25;
                    const lx = center + labelRadius * Math.cos(p.angle);
                    const ly = center + labelRadius * Math.sin(p.angle);

                    return (
                        <SvgText
                            key={i}
                            x={lx}
                            y={ly}
                            fill="#A8A29E"
                            fontSize="12"
                            fontWeight="bold"
                            textAnchor="middle"
                            alignmentBaseline="middle"
                        >
                            {p.label}
                        </SvgText>
                    );
                })}
            </Svg>
        </View>
    );
}

import React, { useMemo, useEffect } from 'react';
import { View, Text, Dimensions } from 'react-native';
import Svg, { Polygon, Line, Circle, Text as SvgText, Defs, LinearGradient, Stop, G, Path } from 'react-native-svg';
import Animated, { useAnimatedProps, withSpring, useSharedValue, withDelay, interpolate, withRepeat, withSequence, withTiming, useAnimatedStyle } from 'react-native-reanimated';

const AnimatedPolygon = Animated.createAnimatedComponent(Polygon);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);

interface FlavorDNAProps {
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

export const FlavorDNA = ({ intensities, size = Dimensions.get('window').width - 64 }: FlavorDNAProps) => {
    const center = size / 2;
    const radius = (size / 2) * 0.7;

    const values = {
        acidity: useSharedValue(0),
        body: useSharedValue(0),
        sweetness: useSharedValue(0),
        aroma: useSharedValue(0),
        bitterness: useSharedValue(0),
    };

    const rotation = useSharedValue(0);

    useEffect(() => {
        const keys = Object.keys(values) as (keyof typeof values)[];
        keys.forEach((key, i) => {
            values[key].value = withDelay(i * 150, withSpring(intensities[key] || 5, { damping: 15, stiffness: 80 }));
        });

        rotation.value = withRepeat(withTiming(360, { duration: 10000 }), -1, false);
    }, [intensities]);

    const animatedProps = useAnimatedProps(() => {
        const points = ATTRIBUTES.map((attr, i) => {
            const angle = (i * 2 * Math.PI) / ATTRIBUTES.length - Math.PI / 2;
            const val = values[attr.key as keyof typeof values].value;
            const normalizedValue = Math.max(0.5, Math.min(10, val)) / 10;
            const x = center + radius * normalizedValue * Math.cos(angle);
            const y = center + radius * normalizedValue * Math.sin(angle);
            return `${x},${y}`;
        }).join(' ');

        return { points };
    });

    const radarLineProps = useAnimatedProps(() => {
        const angle = (rotation.value * Math.PI) / 180;
        return {
            x2: center + radius * Math.cos(angle - Math.PI / 2),
            y2: center + radius * Math.sin(angle - Math.PI / 2),
        };
    });

    const gridLayout = useMemo(() => {
        return ATTRIBUTES.map((attr, i) => {
            const angle = (i * 2 * Math.PI) / ATTRIBUTES.length - Math.PI / 2;
            const gx = center + radius * Math.cos(angle);
            const gy = center + radius * Math.sin(angle);
            return { gx, gy, angle, key: attr.key, label: attr.label };
        });
    }, [size]);

    return (
        <View className="items-center justify-center" style={{ width: size, height: size }}>
            <Svg width={size} height={size}>
                <Defs>
                    <LinearGradient id="polyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#ECB176" stopOpacity="0.4" />
                        <Stop offset="100%" stopColor="#D9802E" stopOpacity="0.1" />
                    </LinearGradient>
                    <LinearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#ECB176" stopOpacity="1" />
                        <Stop offset="50%" stopColor="#FFE4C4" stopOpacity="0.8" />
                        <Stop offset="100%" stopColor="#D9802E" stopOpacity="1" />
                    </LinearGradient>
                </Defs>

                {/* Radar Grid Circles */}
                {[0.2, 0.4, 0.6, 0.8, 1.0].map((r, i) => (
                    <Polygon
                        key={`grid-${i}`}
                        points={gridLayout.map(p => {
                            const x = center + radius * r * Math.cos(p.angle);
                            const y = center + radius * r * Math.sin(p.angle);
                            return `${x},${y}`;
                        }).join(' ')}
                        fill="transparent"
                        stroke={i === 4 ? "rgba(236,177,118,0.2)" : "rgba(255,255,255,0.03)"}
                        strokeWidth={i === 4 ? 2 : 1}
                    />
                ))}

                {/* Radar Sweep Line */}
                <AnimatedLine
                    animatedProps={radarLineProps}
                    x1={center}
                    y1={center}
                    stroke="rgba(236,177,118,0.15)"
                    strokeWidth="1"
                />

                {/* Axis lines */}
                {gridLayout.map((p, i) => (
                    <Line
                        key={`axis-${i}`}
                        x1={center}
                        y1={center}
                        x2={p.gx}
                        y2={p.gy}
                        stroke="rgba(255,255,255,0.05)"
                        strokeDasharray="2 4"
                    />
                ))}

                {/* Main Data Polygon */}
                <AnimatedPolygon
                    animatedProps={animatedProps}
                    fill="url(#polyGrad)"
                    stroke="url(#borderGrad)"
                    strokeWidth="4"
                    strokeLinejoin="round"
                />

                {/* Value Nodes */}
                {gridLayout.map((p, i) => {
                    const nodeProps = useAnimatedProps(() => {
                        const val = values[p.key as keyof typeof values].value;
                        const normalizedValue = Math.max(0.5, Math.min(10, val)) / 10;
                        const x = center + radius * normalizedValue * Math.cos(p.angle);
                        const y = center + radius * normalizedValue * Math.sin(p.angle);
                        return { cx: x, cy: y };
                    });

                    return (
                        <G key={`node-${i}`}>
                            <AnimatedCircle animatedProps={nodeProps} r="12" fill="rgba(236,177,118,0.1)" />
                            <AnimatedCircle animatedProps={nodeProps} r="4" fill="#ECB176" stroke="white" strokeWidth="1" />
                        </G>
                    );
                })}

                {/* Labels */}
                {gridLayout.map((p, i) => {
                    const lx = center + (radius + 25) * Math.cos(p.angle);
                    const ly = center + (radius + 25) * Math.sin(p.angle);

                    return (
                        <G key={`label-${i}`}>
                            <SvgText
                                x={lx}
                                y={ly - 5}
                                fill="white"
                                fontSize="10"
                                fontWeight="900"
                                textAnchor="middle"
                            >
                                {p.label}
                            </SvgText>
                            <SvgText
                                x={lx}
                                y={ly + 8}
                                fill="#ECB176"
                                fontSize="12"
                                fontWeight="900"
                                textAnchor="middle"
                            >
                                {`${intensities[p.key as keyof typeof intensities] || 0}`}
                            </SvgText>
                        </G>
                    );
                })}
            </Svg>

            {/* Core Glow */}
            <View className="absolute w-2 h-2 rounded-full bg-accent shadow-accent shadow-2xl" />
        </View>
    );
};

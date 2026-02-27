import React, { useMemo, useEffect } from 'react';
import { View, Text, Dimensions } from 'react-native';
import Svg, { Polygon, Line, Circle, Text as SvgText, Defs, LinearGradient, Stop, G, Filter, FeGaussianBlur, FeMerge, FeMergeNode } from 'react-native-svg';
import Animated, { useAnimatedProps, withSpring, useSharedValue, withDelay, interpolate, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

const AnimatedPolygon = Animated.createAnimatedComponent(Polygon);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedG = Animated.createAnimatedComponent(G);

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

export default function FlavorDNA({ intensities, size = Dimensions.get('window').width - 48 }: FlavorDNAProps) {
    const center = size / 2;
    const radius = (size / 2) * 0.65;

    // Shared values for each axis
    const values = {
        acidity: useSharedValue(0),
        body: useSharedValue(0),
        sweetness: useSharedValue(0),
        aroma: useSharedValue(0),
        bitterness: useSharedValue(0),
    };

    const pulse = useSharedValue(1);

    useEffect(() => {
        // Animate values on mount
        const keys = Object.keys(values) as (keyof typeof values)[];
        keys.forEach((key, i) => {
            values[key].value = withDelay(i * 100, withSpring(intensities[key] || 5, { damping: 12 }));
        });

        // Loop pulsing effect
        pulse.value = withRepeat(
            withSequence(
                withTiming(1.05, { duration: 1500 }),
                withTiming(1, { duration: 1500 })
            ),
            -1,
            true
        );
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

    const gridLayout = useMemo(() => {
        return ATTRIBUTES.map((attr, i) => {
            const angle = (i * 2 * Math.PI) / ATTRIBUTES.length - Math.PI / 2;
            const gx = center + radius * Math.cos(angle);
            const gy = center + radius * Math.sin(angle);
            return { gx, gy, angle, key: attr.key, label: attr.label };
        });
    }, [size]);

    return (
        <View className="items-center justify-center relative" style={{ width: size, height: size }}>
            {/* HUD Corner Decorations */}
            <View className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent/30 rounded-tl-xl" />
            <View className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent/30 rounded-tr-xl" />
            <View className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent/30 rounded-bl-xl" />
            <View className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/30 rounded-br-xl" />

            <Svg width={size} height={size}>
                <Defs>
                    <LinearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#ECB176" stopOpacity="0.6" />
                        <Stop offset="100%" stopColor="#CC935B" stopOpacity="0.2" />
                    </LinearGradient>
                    <LinearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#ECB176" stopOpacity="1" />
                        <Stop offset="100%" stopColor="#FFE4C4" stopOpacity="0.8" />
                    </LinearGradient>
                </Defs>

                {/* Background Grid Pentagons */}
                {[0.2, 0.4, 0.6, 0.8, 1.0].map((r, i) => (
                    <Polygon
                        key={`grid-${i}`}
                        points={gridLayout.map(p => {
                            const x = center + radius * r * Math.cos(p.angle);
                            const y = center + radius * r * Math.sin(p.angle);
                            return `${x},${y}`;
                        }).join(' ')}
                        fill="transparent"
                        stroke={i === 4 ? "rgba(236,177,118,0.3)" : "rgba(255,255,255,0.05)"}
                        strokeWidth={i === 4 ? 1.5 : 1}
                    />
                ))}

                {/* Axis lines */}
                {gridLayout.map((p, i) => (
                    <Line
                        key={`axis-${i}`}
                        x1={center}
                        y1={center}
                        x2={p.gx}
                        y2={p.gy}
                        stroke="rgba(255,255,255,0.08)"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                    />
                ))}

                {/* Animated Data Polygon */}
                <AnimatedPolygon
                    animatedProps={animatedProps}
                    fill="url(#grad)"
                    stroke="url(#lineGrad)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                />

                {/* Vertex Nodes (Glowy Dots) */}
                {gridLayout.map((p, i) => {
                    const nodeAnimatedProps = useAnimatedProps(() => {
                        const val = values[p.key as keyof typeof values].value;
                        const normalizedValue = Math.max(0.5, Math.min(10, val)) / 10;
                        const x = center + radius * normalizedValue * Math.cos(p.angle);
                        const y = center + radius * normalizedValue * Math.sin(p.angle);
                        return { cx: x, cy: y };
                    });

                    return (
                        <G key={`node-group-${i}`}>
                            <AnimatedCircle
                                animatedProps={nodeAnimatedProps}
                                r="4"
                                fill="#ECB176"
                            />
                            <AnimatedCircle
                                animatedProps={nodeAnimatedProps}
                                r="10"
                                fill="rgba(236,177,118,0.2)"
                            />
                        </G>
                    );
                })}

                {/* Dynamic Value Labels */}
                {gridLayout.map((p, i) => {
                    const labelRadius = radius * 1.25;
                    const lx = center + labelRadius * Math.cos(p.angle);
                    const ly = center + labelRadius * Math.sin(p.angle);

                    return (
                        <G key={`label-group-${i}`}>
                            {/* Label Background for readability */}
                            <Circle cx={lx} cy={ly} r="18" fill="rgba(0,0,0,0.4)" />

                            <SvgText
                                x={lx}
                                y={ly - 4}
                                fill="#ECB176"
                                fontSize="12"
                                fontWeight="bold"
                                textAnchor="middle"
                            >
                                {p.label}
                            </SvgText>

                            <SvgText
                                x={lx}
                                y={ly + 10}
                                fill="#A8A29E"
                                fontSize="8"
                                fontWeight="bold"
                                textAnchor="middle"
                            >
                                {`${intensities[p.key as keyof typeof intensities] || 0}/10`}
                            </SvgText>
                        </G>
                    );
                })}

                {/* Center Pulse */}
                <AnimatedCircle
                    cx={center}
                    cy={center}
                    r="4"
                    fill="#ECB176"
                />
            </Svg>

            {/* Futuristic Badge in the middle (Text) */}
            <View className="absolute items-center justify-center">
                <View className="bg-accent/5 px-3 py-1 rounded-md border border-accent/20">
                    <Text className="text-accent text-[8px] font-black uppercase tracking-widest">DNA Scan Active</Text>
                </View>
            </View>
        </View>
    );
}

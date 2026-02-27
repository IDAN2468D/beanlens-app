import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import Svg, { Polygon, Line, Circle, Text as SvgText } from 'react-native-svg';

interface SensoryChartProps {
    intensities: {
        acidity: number;
        body: number;
        sweetness: number;
        aroma: number;
        bitterness: number;
    };
    size?: number;
}

const SensoryChart: React.FC<SensoryChartProps> = ({ intensities, size = 200 }) => {
    const margin = 40;
    const center = size / 2;
    const radius = (size - margin * 2) / 2;

    const labels = [
        { key: 'acidity', label: 'חמיצות' },
        { key: 'body', label: 'גוף' },
        { key: 'sweetness', label: 'מתיקות' },
        { key: 'aroma', label: 'ארומה' },
        { key: 'bitterness', label: 'מרירות' },
    ];

    const angleStep = (Math.PI * 2) / labels.length;

    // Convert polar to cartesian
    const getPoint = (index: number, value: number, maxRadius: number) => {
        const angle = index * angleStep - Math.PI / 2;
        const r = (value / 10) * maxRadius;
        return {
            x: center + r * Math.cos(angle),
            y: center + r * Math.sin(angle),
        };
    };

    const points = labels.map((l, i) => {
        const val = intensities[l.key as keyof typeof intensities] || 0;
        const p = getPoint(i, val, radius);
        return `${p.x},${p.y}`;
    }).join(' ');

    const axisLines = labels.map((_, i) => {
        const p = getPoint(i, 10, radius);
        return (
            <Line
                key={`line-${i}`}
                x1={center}
                y1={center}
                x2={p.x}
                y2={p.y}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
            />
        );
    });

    const backgroundCircles = [0.2, 0.4, 0.6, 0.8, 1].map((p, i) => (
        <Circle
            key={`circle-${i}`}
            cx={center}
            cy={center}
            r={radius * p}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
        />
    ));

    const labelElements = labels.map((l, i) => {
        const p = getPoint(i, 11, radius + 5);
        return (
            <SvgText
                key={`label-${i}`}
                x={p.x}
                y={p.y}
                fill="rgba(255,255,255,0.4)"
                fontSize="10"
                fontWeight="bold"
                textAnchor="middle"
                alignmentBaseline="middle"
            >
                {l.label}
            </SvgText>
        );
    });

    return (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={size} height={size}>
                {backgroundCircles}
                {axisLines}
                <Polygon
                    points={points}
                    fill="rgba(236, 177, 118, 0.3)"
                    stroke="#ECB176"
                    strokeWidth="2"
                />
                {labelElements}
                {/* Center point */}
                <Circle cx={center} cy={center} r="2" fill="#ECB176" />
            </Svg>
        </View>
    );
};

export default SensoryChart;

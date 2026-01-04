import React from 'react';
import styles from './IndicatorChart.module.css';

const IndicatorChart = ({ item }) => {
    const { item_name, value, unit, reference_range, is_abnormal } = item;

    // Try to parse numerical values
    const numValue = parseFloat(value);

    // Parse reference range (e.g., "3.5-9.5" or "0 - 1.7")
    const rangeMatch = reference_range ? reference_range.match(/(\d+\.?\d*)\s*-\s*(\d+\.?\d*)/) : null;

    let min, max;
    if (rangeMatch) {
        min = parseFloat(rangeMatch[1]);
        max = parseFloat(rangeMatch[2]);
    }

    const isNumerical = !isNaN(numValue) && min !== undefined && max !== undefined;

    // Calculate percentage position
    let position = 50;
    if (isNumerical) {
        const range = max - min;
        position = ((numValue - min) / range) * 50 + 25; // Map to 25%-75% of the bar for normal values
        position = Math.max(5, Math.min(95, position)); // Clamp
    }

    // New calculations for the updated structure
    const rangeStart = isNumerical ? 25 : 0; // Reference range starts at 25%
    const rangeWidth = isNumerical ? 50 : 0; // Reference range is 50% wide
    const percentage = position; // The calculated position for the marker

    return (
        <div className={styles.container}>
            {isNumerical ? (
                <>
                    <div className={styles.header}>
                        <span className={styles.label}>{item_name}</span>
                        <span className={`${styles.value} ${is_abnormal ? styles.abnormal : styles.normal}`}>
                            {value} <small style={{ fontSize: '0.7rem', opacity: 0.6 }}>{unit}</small>
                        </span>
                    </div>

                    <div className={styles.chartTrack}>
                        {/* Reference Range Strip */}
                        <div
                            className={styles.referenceRange}
                            style={{ left: `${rangeStart}%`, width: `${rangeWidth}%` }}
                        />

                        {/* Current Value Marker */}
                        <div
                            className={styles.marker}
                            style={{ left: `${percentage}%` }}
                        >
                            <div className={styles.markerGlow} style={{
                                backgroundColor: is_abnormal ? 'var(--accent-danger)' : 'var(--primary)'
                            }} />
                        </div>
                    </div>

                    <div className={styles.rangeLabel}>
                        <span>{min}</span>
                        <span>{max}</span>
                    </div>
                </>
            ) : (
                <div className={styles.textContainer}>
                    <div className={styles.header}>
                        <span className={styles.label}>{item_name}</span>
                        {is_abnormal ? (
                            <span className={styles.tagAbnormal}>异常</span>
                        ) : (
                            <span className={styles.tagNormal}>正常</span>
                        )}
                    </div>
                    <div className={styles.valueText}>
                        {value}
                    </div>
                </div>
            )}
        </div>
    );
};

export default IndicatorChart;

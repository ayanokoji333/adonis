import { FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { AdonisButton } from '../components/AdonisButton';
import { GlassCard } from '../components/GlassCard';
import { AdonisTheme } from '../constants/AdonisTheme';
import { progressApi } from '../constants/api';

export default function ScanScreen() {
    const router = useRouter();
    const scanLinePos = useSharedValue(0);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<any>(null);

    useEffect(() => {
        scanLinePos.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 2000 }),
                withTiming(0, { duration: 2000 })
            ),
            -1
        );
    }, []);

    const handleGenerateReport = async () => {
        setAnalyzing(true);
        try {
            const mockResult = {
                clavicular_ratio: 0.92,
                biacromial_width: 48.2,
                aesthetic_score: 88,
            };

            const saved = await progressApi.saveEntry(mockResult).catch(() => mockResult);
            setResult(saved);
        } finally {
            setAnalyzing(false);
        }
    };

    const animatedStyle = useAnimatedStyle(() => ({
        top: `${scanLinePos.value * 100}%`
    }));

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <AdonisButton title="←" onPress={() => router.back()} variant="outline" style={{ width: 50 }} />
                    <Text style={styles.title}>AI_FRAME_SCAN</Text>
                </View>

                <View style={styles.scanContainer}>
                    <View style={styles.scanBox}>
                        <FontAwesome5 name="user-alt" size={150} color="rgba(112, 0, 255, 0.2)" />
                        <Animated.View style={[styles.scanLine, animatedStyle]} />
                    </View>
                    <Text style={styles.statusText}>
                        {analyzing ? 'AI_ENGINE_PROCESSING...' : 'READY_FOR_FRAME_ANALYSIS'}
                    </Text>
                </View>

                <GlassCard style={styles.resultCard}>
                    <View style={styles.resultRow}>
                        <Text style={styles.resultLabel}>CLAVICULAR_RATIO</Text>
                        <Text style={styles.resultValue}>{result?.clavicular_ratio || '0.92'} [OPTIMAL]</Text>
                    </View>
                    <View style={styles.resultRow}>
                        <Text style={styles.resultLabel}>BIACROMIAL_WIDTH</Text>
                        <Text style={styles.resultValue}>{result?.biacromial_width || '48.2'} cm</Text>
                    </View>
                </GlassCard>

                <AdonisButton
                    title={analyzing ? "ANALYZING..." : "GENERATE FULL REPORT"}
                    onPress={handleGenerateReport}
                    style={analyzing ? { opacity: 0.7 } : {}}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AdonisTheme.colors.background,
    },
    container: {
        flex: 1,
        padding: AdonisTheme.spacing.lg,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        marginBottom: 40,
    },
    title: {
        fontSize: 20,
        fontWeight: '900',
        color: '#FFF',
    },
    scanContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scanBox: {
        width: 250,
        height: 350,
        borderWidth: 1,
        borderColor: AdonisTheme.colors.primary,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(112, 0, 255, 0.05)',
        overflow: 'hidden',
    },
    scanLine: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: AdonisTheme.colors.secondary,
        shadowColor: AdonisTheme.colors.secondary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 5,
    },
    statusText: {
        marginTop: 20,
        fontSize: 12,
        color: AdonisTheme.colors.secondary,
        fontWeight: '700',
        letterSpacing: 1,
    },
    resultCard: {
        marginBottom: 30,
        padding: 20,
    },
    resultRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    resultLabel: {
        fontSize: 12,
        color: AdonisTheme.colors.textMuted,
    },
    resultValue: {
        fontSize: 12,
        fontWeight: '700',
        color: '#FFF',
    }
});

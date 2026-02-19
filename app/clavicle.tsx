import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AdonisButton } from '../components/AdonisButton';
import { GlassCard } from '../components/GlassCard';
import { AdonisTheme } from '../constants/AdonisTheme';

export default function ClavicleScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <AdonisButton title="← BACK" onPress={() => router.back()} variant="outline" style={{ height: 40, width: 80 }} />
                    <Text style={styles.title}>WIDE_FRAME</Text>
                </View>

                <GlassCard style={styles.heroCard}>
                    <Text style={styles.heroText}>CLAVICULAR WIDENING PROTOCOL // VERSION 2.6.4</Text>
                    <View style={styles.statRow}>
                        <View>
                            <Text style={styles.statLabel}>LATERAL WIDTH</Text>
                            <Text style={styles.statValue}>+1.2cm</Text>
                        </View>
                        <View>
                            <Text style={styles.statLabel}>TIER</Text>
                            <Text style={styles.statValue}>V-TAPER_II</Text>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>DAILY DRILLS</Text>

                <GlassCard style={styles.drillCard}>
                    <View style={styles.drillInfo}>
                        <MaterialCommunityIcons name="weight-lifter" size={24} color={AdonisTheme.colors.secondary} />
                        <View style={{ marginLeft: 12 }}>
                            <Text style={styles.drillName}>LATERAL DECOMPRESSION</Text>
                            <Text style={styles.drillMeta}>3 SETS // 45 SEC HOLD</Text>
                        </View>
                    </View>
                </GlassCard>

                <GlassCard style={styles.drillCard}>
                    <View style={styles.drillInfo}>
                        <MaterialCommunityIcons name="arm-flex" size={24} color={AdonisTheme.colors.primary} />
                        <View style={{ marginLeft: 12 }}>
                            <Text style={styles.drillName}>REAR DELT ISOLATION</Text>
                            <Text style={styles.drillMeta}>4 SETS // 15 REPS</Text>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>2026 META NOTES</Text>
                <GlassCard>
                    <Text style={styles.metaBody}>
                        "The illusion of width is built on the clavicular bone length + rear delt thickness. In 2026, we prioritize lateral shoulder health over raw mass."
                    </Text>
                </GlassCard>

                <AdonisButton title="LOG WORKOUT" onPress={() => { }} style={{ marginTop: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AdonisTheme.colors.background,
    },
    scrollContent: {
        padding: AdonisTheme.spacing.lg,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        marginBottom: 30,
        marginTop: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        color: '#FFF',
        letterSpacing: 2,
    },
    heroCard: {
        padding: 20,
        marginBottom: 30,
    },
    heroText: {
        fontSize: 10,
        fontWeight: '700',
        color: AdonisTheme.colors.secondary,
        letterSpacing: 1,
        marginBottom: 16,
    },
    statRow: {
        flexDirection: 'row',
        gap: 40,
    },
    statLabel: {
        fontSize: 10,
        color: AdonisTheme.colors.textMuted,
        marginBottom: 4,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFF',
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '800',
        color: AdonisTheme.colors.textMuted,
        letterSpacing: 2,
        marginBottom: 16,
        marginTop: 20,
    },
    drillCard: {
        marginBottom: 12,
        padding: 16,
    },
    drillInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    drillName: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFF',
    },
    drillMeta: {
        fontSize: 10,
        color: AdonisTheme.colors.textMuted,
        marginTop: 2,
    },
    metaBody: {
        fontSize: 13,
        lineHeight: 20,
        color: AdonisTheme.colors.textMuted,
        fontStyle: 'italic',
    }
});

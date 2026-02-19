import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AdonisButton } from '../components/AdonisButton';
import { GlassCard } from '../components/GlassCard';
import { AdonisTheme } from '../constants/AdonisTheme';
import { authApi, progressApi } from '../constants/api';

export default function HomeDashboard() {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);
  const [latestProgress, setLatestProgress] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = await authApi.getMe().catch(() => null);
        const progress = await progressApi.getHistory().catch(() => []);

        setUserData(user);
        if (progress.length > 0) {
          setLatestProgress(progress[progress.length - 1]);
        }
      } catch (e) {
        console.log("Integration Mode: Using local fallbacks");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={AdonisTheme.colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>GOOD MORNING,</Text>
            <Text style={styles.username}>{userData?.username || 'ADONIS_USER_01'}</Text>
          </View>
          <View style={styles.statusBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.statusText}>ASCENDING</Text>
          </View>
        </View>

        {/* Hero Progress Card */}
        <GlassCard style={styles.heroCard}>
          <Text style={styles.cardLabel}>OVERALL AESTHETIC PROGRESS</Text>
          <View style={styles.heroStats}>
            <Text style={styles.percentage}>{latestProgress?.aesthetic_score || '84'}%</Text>
            <View style={styles.progressContainer}>
              <View style={[styles.progressBar, { width: `${latestProgress?.aesthetic_score || 84}%` }]} />
            </View>
          </View>
          <Text style={styles.trendText}>
            {latestProgress ? `SAVED: ${latestProgress.biacromial_width}cm` : '+2.4% THIS WEEK // CLAVICLE OPTIMIZATION'}
          </Text>
        </GlassCard>

        {/* Navigation Grid */}
        <Text style={styles.sectionTitle}>OPTIMIZATION PROTOCOLS</Text>
        <View style={styles.grid}>
          <Link href="/clavicle" asChild>
            <GlassCard style={styles.gridItem}>
              <MaterialCommunityIcons name="stretch-to-page" size={32} color={AdonisTheme.colors.secondary} />
              <Text style={styles.gridLabel}>CLAVICLE</Text>
              <Text style={styles.gridValue}>WIDE FRAME</Text>
            </GlassCard>
          </Link>

          <Link href="/scan" asChild>
            <GlassCard style={styles.gridItem}>
              <FontAwesome5 name="scan" size={28} color={AdonisTheme.colors.primary} />
              <Text style={styles.gridLabel}>AI SCAN</Text>
              <Text style={styles.gridValue}>FRAME_ANALYSIS</Text>
            </GlassCard>
          </Link>

          <Link href="/shop" asChild>
            <GlassCard style={styles.gridItem}>
              <FontAwesome5 name="shopping-bag" size={26} color={AdonisTheme.colors.accent} />
              <Text style={styles.gridLabel}>SHOP</Text>
              <Text style={styles.gridValue}>GEAR_UP</Text>
            </GlassCard>
          </Link>

          <View style={{ width: '48%' }}>
            <GlassCard style={styles.gridItemInner}>
              <MaterialCommunityIcons name="brain" size={32} color={AdonisTheme.colors.success} />
              <Text style={styles.gridLabel}>MENTAL</Text>
              <Text style={styles.gridValue}>FOCUS_FLOW</Text>
            </GlassCard>
          </View>
        </View>

        {/* Featured Trend Section */}
        <Text style={styles.sectionTitle}>2026 TREND RADAR</Text>
        <GlassCard style={styles.trendCard}>
          <View style={styles.trendHeader}>
            <Text style={styles.trendTitle}>CLAVICULAR WIDENING</Text>
            <View style={styles.hotBadge}>
              <Text style={styles.hotText}>HOT</Text>
            </View>
          </View>
          <Text style={styles.trendDescription}>
            New lateral raise protocols mixed with hyper-targeted rear-delt myofibrillar stimulation is the 2026 meta for wide frames.
          </Text>
          <AdonisButton
            title="START PROTOCOL"
            onPress={() => { }}
            style={{ marginTop: AdonisTheme.spacing.md }}
          />
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AdonisTheme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: AdonisTheme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: AdonisTheme.spacing.lg,
    paddingBottom: AdonisTheme.spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: AdonisTheme.spacing.xl,
    marginTop: AdonisTheme.spacing.sm,
  },
  greeting: {
    fontSize: 12,
    fontWeight: '600',
    color: AdonisTheme.colors.textMuted,
    letterSpacing: 2,
  },
  username: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AdonisTheme.colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: AdonisTheme.colors.success,
    marginRight: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 1,
  },
  heroCard: {
    marginBottom: AdonisTheme.spacing.xl,
  },
  cardLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: AdonisTheme.colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  heroStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  percentage: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFF',
    marginRight: 20,
  },
  progressContainer: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 3,
  },
  progressBar: {
    height: '100%',
    backgroundColor: AdonisTheme.colors.primary,
    borderRadius: 3,
  },
  trendText: {
    fontSize: 11,
    fontWeight: '600',
    color: AdonisTheme.colors.secondary,
    letterSpacing: 0.5,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: AdonisTheme.colors.textMuted,
    letterSpacing: 2,
    marginBottom: AdonisTheme.spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: AdonisTheme.spacing.xl,
  },
  gridItem: {
    width: '48%',
  },
  gridItemInner: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  gridLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: AdonisTheme.colors.textMuted,
    marginTop: 12,
    letterSpacing: 1,
  },
  gridValue: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFF',
    marginTop: 4,
  },
  trendCard: {
    padding: AdonisTheme.spacing.lg,
  },
  trendHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  trendTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFF',
  },
  hotBadge: {
    backgroundColor: AdonisTheme.colors.danger,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  hotText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FFF',
  },
  trendDescription: {
    fontSize: 14,
    color: AdonisTheme.colors.textMuted,
    lineHeight: 20,
  }
});

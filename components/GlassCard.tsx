import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { AdonisTheme } from '../constants/AdonisTheme';

interface GlassCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    intensity?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, style, intensity = 20 }) => {
    return (
        <View style={[styles.container, style]}>
            <LinearGradient
                colors={['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.02)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientBorder}
            >
                <BlurView intensity={intensity} tint="dark" style={styles.blurContainer}>
                    <View style={styles.content}>
                        {children}
                    </View>
                </BlurView>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: AdonisTheme.roundness.md,
        overflow: 'hidden',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
    },
    gradientBorder: {
        padding: 1, // Border width
        borderRadius: AdonisTheme.roundness.md,
    },
    blurContainer: {
        borderRadius: AdonisTheme.roundness.md,
        overflow: 'hidden',
    },
    content: {
        padding: AdonisTheme.spacing.md,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
    },
});

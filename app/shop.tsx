import { FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AdonisButton } from '../components/AdonisButton';
import { GlassCard } from '../components/GlassCard';
import { AdonisTheme } from '../constants/AdonisTheme';
import { shopApi } from '../constants/api';

export default function ShopScreen() {
    const router = useRouter();
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        shopApi.getProducts()
            .then(setProducts)
            .catch(() => {
                // Fallback data
                setProducts([
                    { id: '1', name: 'WIDE_FRAME_BAR', price: '$49.99', description: 'Symmetrical grip optimization.' },
                    { id: '2', name: 'POSTURE_CORRECTOR_V3', price: '$35.00', description: 'Clavicular alignment tool.' },
                    { id: '3', name: 'IONIC_MAGNESIUM', price: '$22.50', description: 'Muscle density booster.' },
                ]);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <AdonisButton title="←" onPress={() => router.back()} variant="outline" style={{ width: 50 }} />
                    <Text style={styles.title}>AESTHETIC_MERCH</Text>
                </View>

                {loading ? (
                    <ActivityIndicator size="large" color={AdonisTheme.colors.primary} style={{ marginTop: 50 }} />
                ) : (
                    <FlatList
                        data={products}
                        keyExtractor={item => item.id.toString()}
                        renderItem={({ item }) => (
                            <GlassCard style={styles.productCard}>
                                <View style={styles.productInfo}>
                                    <View style={styles.iconBox}>
                                        <FontAwesome5 name={item.icon || "box-open"} size={24} color={AdonisTheme.colors.primary} />
                                    </View>
                                    <View style={{ flex: 1, marginLeft: 16 }}>
                                        <Text style={styles.productName}>{item.name}</Text>
                                        <Text style={styles.productDesc}>{item.description || item.desc}</Text>
                                    </View>
                                    <Text style={styles.price}>{item.price}</Text>
                                </View>
                                <AdonisButton title="ADD TO CART" onPress={() => { }} variant="secondary" style={{ height: 40, marginTop: 16 }} />
                            </GlassCard>
                        )}
                        contentContainerStyle={{ paddingBottom: 40 }}
                    />
                )}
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
        marginBottom: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: '900',
        color: '#FFF',
    },
    productCard: {
        marginBottom: 16,
        padding: 16,
    },
    productInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 10,
        backgroundColor: 'rgba(255,255,255,0.03)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    productName: {
        fontSize: 16,
        fontWeight: '800',
        color: '#FFF',
    },
    productDesc: {
        fontSize: 12,
        color: AdonisTheme.colors.textMuted,
        marginTop: 2,
    },
    price: {
        fontSize: 14,
        fontWeight: '900',
        color: AdonisTheme.colors.secondary,
    }
});

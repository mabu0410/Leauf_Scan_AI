import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { SeverityBadge } from '../components/SeverityBadge';
import { DiseaseCard } from '../components/DiseaseCard';
import { MOCK_DISEASE_RESULT, MOCK_DISEASES_LIBRARY } from '../data/mockData';
import { theme } from '../theme/theme';

type Props = {
    navigation: StackNavigationProp<RootStackParamList, 'DiseaseDetail'>;
    route: RouteProp<RootStackParamList, 'DiseaseDetail'>;
};

export default function DiseaseDetailScreen({ navigation, route }: Props) {
    const disease = MOCK_DISEASE_RESULT;
    const relatedDiseases = MOCK_DISEASES_LIBRARY.filter(d => d.id !== route.params.diseaseId).slice(0, 3);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color={theme.colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Chi tiết bệnh</Text>
                <TouchableOpacity style={styles.backButton}>
                    <Ionicons name="bookmark-outline" size={22} color={theme.colors.textPrimary} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Image */}
                <Image source={{ uri: disease.image }} style={styles.heroImage} />

                {/* Title */}
                <View style={styles.titleSection}>
                    <Text style={styles.diseaseName}>{disease.name}</Text>
                    <SeverityBadge severity={disease.severity} size="lg" />
                </View>

                {/* Description */}
                <Text style={styles.description}>{disease.description}</Text>

                {/* Symptoms */}
                <Text style={styles.sectionTitle}>Triệu chứng</Text>
                {disease.symptoms.map((s, i) => (
                    <View key={i} style={styles.bulletRow}>
                        <View style={styles.bullet} />
                        <Text style={styles.bulletText}>{s}</Text>
                    </View>
                ))}

                {/* Treatment */}
                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Cách điều trị</Text>
                {disease.treatment.map((t, i) => (
                    <View key={i} style={styles.stepCard}>
                        <View style={styles.stepNumber}>
                            <Text style={styles.stepNumberText}>{i + 1}</Text>
                        </View>
                        <Text style={styles.stepText}>{t}</Text>
                    </View>
                ))}

                {/* Prevention */}
                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Phòng ngừa</Text>
                {disease.prevention.map((p, i) => (
                    <View key={i} style={styles.bulletRow}>
                        <Ionicons name="shield-checkmark" size={16} color={theme.colors.primary} />
                        <Text style={styles.bulletText}>{p}</Text>
                    </View>
                ))}

                {/* Related Diseases */}
                {relatedDiseases.length > 0 && (
                    <>
                        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Bệnh tương tự</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.relatedRow}>
                            {relatedDiseases.map(d => (
                                <View key={d.id} style={styles.relatedCard}>
                                    <DiseaseCard disease={d} onPress={() => navigation.push('DiseaseDetail', { diseaseId: d.id })} />
                                </View>
                            ))}
                        </ScrollView>
                    </>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.bg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: theme.colors.bgCard,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.colors.textPrimary,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    heroImage: {
        width: '100%',
        height: 220,
        borderRadius: 20,
        resizeMode: 'cover',
        marginBottom: 20,
    },
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    diseaseName: {
        fontSize: 24,
        fontWeight: '700',
        color: theme.colors.textPrimary,
        flex: 1,
        marginRight: 12,
    },
    description: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        lineHeight: 22,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: theme.colors.textPrimary,
        marginBottom: 12,
    },
    bulletRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        marginBottom: 8,
    },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: theme.colors.primary,
        marginTop: 6,
    },
    bulletText: {
        flex: 1,
        fontSize: 14,
        color: theme.colors.textSecondary,
        lineHeight: 20,
    },
    stepCard: {
        flexDirection: 'row',
        backgroundColor: theme.colors.bgCard,
        borderRadius: 14,
        padding: 14,
        gap: 12,
        alignItems: 'flex-start',
        marginBottom: 8,
        borderWidth: 0.5,
        borderColor: theme.colors.border,
    },
    stepNumber: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: theme.colors.primaryPale,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepNumberText: {
        fontSize: 13,
        fontWeight: '700',
        color: theme.colors.primary,
    },
    stepText: {
        flex: 1,
        fontSize: 14,
        color: theme.colors.textSecondary,
        lineHeight: 20,
    },
    relatedRow: {
        marginBottom: 20,
    },
    relatedCard: {
        marginRight: 12,
    },
});

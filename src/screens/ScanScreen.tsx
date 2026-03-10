import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Button } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { CameraView, useCameraPermissions, CameraType } from 'expo-camera';
import { RootStackParamList } from '../types';
import { MOCK_DISEASE_RESULT } from '../data/mockData';
import { ScanOverlay } from '../components/ScanOverlay';
import { theme } from '../theme/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ScanScreen() {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const [isScanning, setIsScanning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [facing, setFacing] = useState<CameraType>('back');
    const [permission, requestPermission] = useCameraPermissions();

    useEffect(() => {
        if (!isScanning) return;
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 2;
            });
        }, 50);
        return () => clearInterval(interval);
    }, [isScanning]);

    useEffect(() => {
        if (progress >= 100 && isScanning) {
            setIsScanning(false);
            navigation.navigate('Result', { result: MOCK_DISEASE_RESULT });
        }
    }, [progress, isScanning, navigation]);

    if (!permission) {
        // Camera permissions are still loading.
        return <View style={styles.container} />;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <View style={styles.permissionContainer}>
                <Ionicons name="camera-outline" size={64} color={theme.colors.primary} />
                <Text style={styles.permissionText}>Chúng tôi cần quyền truy cập camera để quét lá cây</Text>
                <TouchableOpacity onPress={requestPermission} style={styles.permissionButton}>
                    <Text style={styles.permissionButtonText}>Cho phép truy cập</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>Quay lại</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleCapture = () => {
        setIsScanning(true);
        setProgress(0);
    };

    const toggleCameraFacing = () => {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    };

    return (
        <View style={styles.container}>
            {/* Camera View */}
            <CameraView style={styles.cameraView} facing={facing}>
                {/* Scan Overlay */}
                <ScanOverlay />
            </CameraView>

            {/* Top Bar */}
            <View style={styles.topBar}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.topButton}>
                    <Ionicons name="close" size={24} color={theme.colors.white} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.topButton}>
                    <Ionicons name="flash-outline" size={24} color={theme.colors.white} />
                </TouchableOpacity>
            </View>

            {/* Bottom Controls */}
            <View style={styles.bottomControls}>
                {isScanning ? (
                    <View style={styles.progressContainer}>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: `${progress}%` }]} />
                        </View>
                        <Text style={styles.progressText}>Đang phân tích... {progress}%</Text>
                    </View>
                ) : (
                    <>
                        {/* Gallery */}
                        <TouchableOpacity style={styles.galleryButton}>
                            <Ionicons name="images-outline" size={24} color={theme.colors.white} />
                        </TouchableOpacity>

                        {/* Capture */}
                        <TouchableOpacity onPress={handleCapture} style={styles.captureButton} activeOpacity={0.8}>
                            <View style={styles.captureInner}>
                                <Ionicons name="scan" size={32} color={theme.colors.white} />
                            </View>
                        </TouchableOpacity>

                        {/* Flip */}
                        <TouchableOpacity onPress={toggleCameraFacing} style={styles.galleryButton}>
                            <Ionicons name="camera-reverse-outline" size={24} color={theme.colors.white} />
                        </TouchableOpacity>
                    </>
                )}
            </View>

            {/* Hint */}
            {!isScanning && (
                <Text style={styles.hint}>Đưa lá cây vào khung hình</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.bgDark,
    },
    cameraView: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#2a2a2a',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholder: {
        alignItems: 'center',
        gap: 12,
    },
    placeholderText: {
        color: theme.colors.textMuted,
        fontSize: 14,
    },
    topBar: {
        position: 'absolute',
        top: 60,
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        zIndex: 20,
    },
    topButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomControls: {
        position: 'absolute',
        bottom: 60,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32,
        paddingHorizontal: 40,
        zIndex: 20,
    },
    galleryButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    captureButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        borderColor: theme.colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 4,
    },
    captureInner: {
        width: '100%',
        height: '100%',
        borderRadius: 36,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressContainer: {
        flex: 1,
        alignItems: 'center',
        gap: 12,
    },
    progressBar: {
        width: '80%',
        height: 6,
        borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.2)',
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: theme.colors.primary,
        borderRadius: 3,
    },
    progressText: {
        color: theme.colors.white,
        fontSize: 14,
        fontWeight: '500',
    },
    hint: {
        position: 'absolute',
        bottom: 160,
        alignSelf: 'center',
        color: 'rgba(255,255,255,0.6)',
        fontSize: 14,
        fontWeight: '500',
        zIndex: 20,
    },
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
        backgroundColor: theme.colors.bg,
        gap: 24,
    },
    permissionText: {
        fontSize: 18,
        color: theme.colors.textPrimary,
        textAlign: 'center',
        lineHeight: 26,
        fontWeight: '500',
    },
    permissionButton: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },
    permissionButtonText: {
        color: theme.colors.white,
        fontSize: 16,
        fontWeight: '600',
    },
    backButton: {
        paddingVertical: 12,
    },
    backButtonText: {
        color: theme.colors.textMuted,
        fontSize: 16,
    },
});

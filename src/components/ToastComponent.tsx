import { Text, Animated, StyleSheet, Dimensions, View } from 'react-native';
import { useEffect, useRef } from 'react';
import { useToast } from './useToast';

const { width } = Dimensions.get('window');

const ToastComponent = () => {
  // Safe usage: catch if no provider is mounted
  let toastContext;
  try {
    toastContext = useToast();
  } catch {
    return null;
  }

  const { toast } = toastContext;
  const slideAnim = useRef(new Animated.Value(-300)).current;

  useEffect(() => {
    if (!toast) return;

    // Slide in
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Slide out after timeout
    const timer = setTimeout(() => {
      Animated.timing(slideAnim, {
        toValue: -300,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }, toast.timeout ?? 7000);

    return () => clearTimeout(timer);
  }, [toast]);

  if (!toast) return null;

  return (
    <View
      style={[
        { width, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', position: 'absolute', zIndex: 1000 },
        toast.position === 'top' ? { top: 60 } : { bottom: 60 },
      ]}
    >
      <Animated.View
        style={[
          styles.toast,
          {
            transform: [{ translateX: slideAnim }],
            backgroundColor:
              toast.type === 'success'
                ? '#0b9b40ff'
                : toast.type === 'error'
                ? '#ef4444'
                : toast.type === 'warning'
                ? '#f59e0b'
                : '#3b82f6',
          },
        ]}
      >
        <Text style={styles.text}>{toast.message}</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  toast: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 4,
    width: width * 0.9,
    zIndex: 1000,
  },
  text: {
    color: 'white',
    fontWeight: '600',
    fontSize: 17,
  },
});

export default ToastComponent;

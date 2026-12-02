import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

export default function App() {

  // Fungsi yang dijalankan saat tombol ditekan
  const handlePress = () => {
    Alert.alert(
      'Mobile Warehouse',
      'Selamat datang! Aplikasi berhasil dijalankan.'
    );
  };

  return (
    <View style={styles.container}>

      {/* Logo atau ikon aplikasi */}
      <Text style={styles.icon}>📦</Text>

      {/* Nama aplikasi */}
      <Text style={styles.title}>
        Mobile Warehouse
      </Text>

      <Text style={styles.subtitle}>
        Management System
      </Text>

      {/* Nama gudang simulasi */}
      <Text style={styles.warehouse}>
        AUREN LOGISTICS
      </Text>

      {/* Deskripsi aplikasi */}
      <Text style={styles.description}>
        Aplikasi mobile untuk membantu mengelola
        data dan aktivitas gudang secara praktis.
      </Text>

      {/* Statistik barang */}
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>120</Text>
        <Text style={styles.statLabel}>
          Barang Aktif
        </Text>
      </View>

      {/* Identitas mahasiswa */}
      <View style={styles.identityCard}>
        <Text style={styles.identity}>
          Nama: Nurhidayah
        </Text>

        <Text style={styles.identity}>
          NIM: 202413011
        </Text>

        <Text style={styles.identity}>
          Program Studi: Sistem Informasi
        </Text>
      </View>

      {/* Tombol dengan interaksi Alert */}
      <Pressable
        style={styles.button}
        onPress={handlePress}
      >
        <Text style={styles.buttonText}>
          Mulai Aplikasi
        </Text>
      </Pressable>

      {/* Footer */}
      <Text style={styles.footer}>
        Modul 1 - Project Initialization
      </Text>

    </View>
  );
}

// Pengaturan desain tampilan tema Sage Green
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#E9EDE3',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  icon: {
    fontSize: 60,
    marginBottom: 10,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#5C6F52',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 17,
    color: '#879B70',
    fontWeight: '600',
    marginTop: 5,
  },

  warehouse: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#5C6F52',
    marginTop: 20,
  },

  description: {
    fontSize: 14,
    color: '#4A5543',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 20,
  },

  statCard: {
    backgroundColor: '#C5D0B6',
    width: '100%',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },

  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#5C6F52',
  },

  statLabel: {
    fontSize: 14,
    color: '#4A5543',
    marginTop: 5,
  },

  identityCard: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 18,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#D5DDCC',
  },

  identity: {
    fontSize: 13,
    color: '#4A5543',
    marginBottom: 8,
  },

  button: {
    backgroundColor: '#879B70',
    width: '100%',
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    fontSize: 12,
    color: '#7D8974',
    marginTop: 25,
  },

});
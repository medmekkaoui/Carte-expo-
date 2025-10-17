import React from 'react';
import { SafeAreaView, StyleSheet, Text, View, Image, StatusBar } from 'react-native';

export default function StudentCard() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.card}>
          {/* Bande supérieure */}
          <View style={styles.header}>
            <Image
              source={require('./assets/emsii.jpeg')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.title}>EMSI MAARIF</Text>
          </View>

          {/* Bande sous le header */}
          <Text style={styles.subtitle}>CARTE D’ÉTUDIANT 2024 / 2025</Text>

          {/* Photo */}
          <View style={styles.photoWrapper}>
            <Image
              source={require('./assets/me.jpg')}
              style={styles.photo}
              resizeMode="cover"
            />
          </View>

          {/* Infos Étudiant */}
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Nom :</Text>
              <Text style={styles.value}>MEKKAOUI</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Prénom :</Text>
              <Text style={styles.value}>MOHAMED</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Niveau :</Text>
              <Text style={styles.value}>4ème Année IIR</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Matricule :</Text>
              <Text style={styles.value}>C-2023-01307</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Adresse :</Text>
              <Text style={[styles.value, { flex: 1 }]}>
                380 Bd Brahim Roudani - Casablanca
              </Text>
            </View>
          </View>

          {/* Bande inférieure */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              École Marocaine des Sciences de l’Ingénieur
            </Text>
          </View>
        </View>

        <StatusBar style="dark" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#edf3f7',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: 340,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    paddingBottom: 10,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: '#15616d',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  logo: {
    width: 50,
    height: 50,
    marginRight: 10,
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 13,
    color: '#15616d',
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 8,
    letterSpacing: 0.3,
  },
  photoWrapper: {
    alignItems: 'center',
    marginVertical: 12,
  },
  photo: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#15616d',
    backgroundColor: '#ddd',
  },
  infoSection: {
    paddingHorizontal: 18,
    marginTop: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  label: {
    fontSize: 13,
    color: '#777',
    fontWeight: '600',
    width: 95,
  },
  value: {
    fontSize: 14,
    color: '#111',
    fontWeight: '700',
  },
  footer: {
    marginTop: 12,
    backgroundColor: '#e0f2f1',
    paddingVertical: 8,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#15616d',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});

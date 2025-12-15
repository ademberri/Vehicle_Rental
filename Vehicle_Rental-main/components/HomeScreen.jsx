import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, StatusBar } from 'react-native';

const DEFAULT_CAR_IMAGE =
  'https://img.freepik.com/free-vector/blue-sedan-car-isolated-white-vector_53876-64366.jpg';

export default function HomeScreen({ navigation, vehicles, userRole, onLogout }) {
  const renderCard = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() => navigation.navigate('Details', { car: item })}
    >
      <Image
        source={{ uri: item.image || DEFAULT_CAR_IMAGE }}
        style={styles.cardImage}
      />
      <View style={styles.cardContent}>
        <View>
          <Text style={styles.carName}>{item.name}</Text>
          <Text style={styles.carType}>Automatic • 5 Seats</Text>
        </View>
        <Text style={styles.price}>
          {item.price} TND<Text style={styles.perDay}>/day</Text>
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.headerRow}>
        <View>
          <Text style={styles.header}>Available Fleet</Text>
          <Text style={styles.subHeader}>
            {userRole === 'admin'
              ? 'Admin mode: you can add cars.'
              : 'User mode: tap a car to rent it.'}
          </Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={vehicles}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerStyle={{ paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      />

      {/* FLOATING ACTION BUTTON (FAB) - only for admin */}
      {userRole === 'admin' && (
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Admin')}>
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa', padding: 20 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
  },
  header: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50' },
  subHeader: { fontSize: 12, color: '#7f8c8d', marginTop: 4 },
  logoutButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#e74c3c',
    borderRadius: 20,
  },
  logoutText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  
  // Card Styles
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    marginBottom: 20, 
    overflow: 'hidden',
    elevation: 4, // Android Shadow
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 // iOS Shadow
  },
  cardImage: { width: '100%', height: 180, resizeMode: 'cover' },
  cardContent: { padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  carName: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50' },
  carType: { fontSize: 12, color: '#7f8c8d', marginTop: 4 },
  price: { fontSize: 18, fontWeight: 'bold', color: '#e74c3c' },
  perDay: { fontSize: 12, color: '#7f8c8d', fontWeight: 'normal' },

  // FAB Styles
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    backgroundColor: '#2c3e50',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    zIndex: 1000,
  },
  fabText: { fontSize: 32, color: 'white', marginTop: -4 },
});
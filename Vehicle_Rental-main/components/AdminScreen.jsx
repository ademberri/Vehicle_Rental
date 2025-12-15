import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker'; // <--- NEW LIBRARY

export default function AdminScreen({ navigation, addNewCar }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null); // Stores the local file path (URI)

  // --- THE FUNCTION TO OPEN GALLERY ---
  // This acts like an Implicit Intent in Android
  const pickImage = async () => {
    //This function asks the phone: "Hey, can I please see your photo gallery?"
    // 1. Request Permission (Like <uses-permission> in AndroidManifest)
    let permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    //to ask for permission 

    if (permissionResult.granted === false) {
      Alert.alert("Permission Required", "We need access to your photos to upload a car image!");
      return;
    }

    // 2. Open the Gallery with LaunchImageLibraryAsync 
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, // Lets user crop the photo
      aspect: [4, 3],
      quality: 1,
    });

    // 3. If user didn't cancel, save the image URI
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const saveCar = () => {
    if(!name || !price) return Alert.alert("Error", "Please fill name and price");
    
    // Use a default image if they didn't pick one
    const finalImage = image || 'https://img.freepik.com/free-vector/blue-sedan-car-isolated-white-vector_53876-64366.jpg';

    addNewCar({ 
      id: Date.now().toString(), 
      name, 
      price: parseFloat(price), 
      image: finalImage
    });
    
    navigation.goBack();//ki tkamal t3amar traja3ek lel home screen
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Add New Vehicle</Text>

      {/* 1. Name Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Vehicle Name</Text>
        <TextInput style={styles.input} placeholder="e.g. Mercedes AMG" value={name} onChangeText={setName} />
      </View>

      {/* 2. Price Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Daily Price (TND)</Text>
        <TextInput style={styles.input} placeholder="e.g. 200" keyboardType="numeric" value={price} onChangeText={setPrice} />
      </View>

      {/* 3. IMAGE PICKER SECTION */}
      <Text style={styles.label}>Vehicle Photo</Text>
      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.previewImage} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.plusIcon}>+</Text>
            <Text style={styles.uploadText}>Tap to Upload Photo</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* 4. Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={saveCar}>
        <Text style={styles.saveButtonText}>ADD TO FLEET</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 25, backgroundColor: '#f5f6fa', justifyContent: 'center' },
  header: { fontSize: 28, fontWeight: 'bold', color: '#2c3e50', marginBottom: 30, textAlign: 'center' },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#34495e', marginBottom: 8 },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#dcdde1', fontSize: 16 },
  
  // Image Picker Styles
  imagePicker: { 
    height: 200, 
    backgroundColor: '#dfe6e9', 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    overflow: 'hidden', 
    borderWidth: 2, 
    borderColor: '#bdc3c7', 
    borderStyle: 'dashed',
    marginBottom: 20
  },
  placeholder: { alignItems: 'center' },
  plusIcon: { fontSize: 40, color: '#7f8c8d' },
  uploadText: { fontSize: 16, color: '#7f8c8d', marginTop: 5 },
  previewImage: { width: '100%', height: '100%' },

  saveButton: { backgroundColor: '#27ae60', padding: 18, borderRadius: 15, alignItems: 'center', elevation: 5 },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
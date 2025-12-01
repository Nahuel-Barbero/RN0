import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, TextInput, Button, TouchableOpacity, Switch } from 'react-native';
import { useState } from 'react';

export default function App() {

  const [isEnabled, setIsEnabled] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Componentes Nativos de React Native</Text>

      {/* View */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📦 View</Text>
        <Text>Contenedor básico para agrupar elementos.</Text>
      </View>

      {/* Text */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📝 Text</Text>
        <Text>Se utiliza para mostrar texto en pantalla.</Text>
      </View>

      {/* Image */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🖼️ Image</Text>
        <Image 
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} 
          style={{ width: 60, height: 60, marginTop: 5 }} 
        />
        <Text>Permite mostrar imágenes locales o remotas.</Text>
      </View>

      {/* TextInput */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>⌨️ TextInput</Text>
        <TextInput 
          placeholder="Escribe algo..."
          style={styles.input}
        />
        <Text>Componente para ingresar texto.</Text>
      </View>

      {/* Button */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔘 Button</Text>
        <Button title="Tocar" onPress={() => {}} />
        <Text>Botón básico.</Text>
      </View>

      {/* TouchableOpacity */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>👆 TouchableOpacity</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Tocar</Text>
        </TouchableOpacity>
        <Text>Botón personalizado con opacidad al presionar.</Text>
      </View>

      {/* Switch */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎚 Switch</Text>
        <Switch value={isEnabled} onValueChange={setIsEnabled} />
        <Text>Interruptor ON/OFF.</Text>
      </View>

      {/* ScrollView */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📜 ScrollView</Text>
        <Text>Permite desplazar contenido que supera la pantalla.</Text>
      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 10,
    borderRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    padding: 10,
    borderRadius: 8,
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#4b7bec',
    padding: 10,
    borderRadius: 8,
    marginTop: 10
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});

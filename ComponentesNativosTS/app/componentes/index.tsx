import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  Image,
  TextInput,
  Button,
  Switch,
  ActivityIndicator,
  Pressable,
  TouchableOpacity,
  FlatList,
  SectionList,
} from "react-native";
import { useState } from "react";

export default function ComponentesNativos() {
  const [switchValue, setSwitchValue] = useState(false);

  const frutas = ["Manzana", "Banana", "Pera"];

  const secciones = [
    { title: "Colores", data: ["Rojo", "Verde", "Azul"] },
    { title: "Animales", data: ["Perro", "Gato", "Loro"] },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Componentes Nativos de React Native</Text>

      {/* View */}
      <View style={styles.card}>
        <Text style={styles.label}>View</Text>
        <Text>Contenedor básico para organizar elementos.</Text>
      </View>

      {/* Text */}
      <View style={styles.card}>
        <Text style={styles.label}>Text</Text>
        <Text>Sirve para mostrar texto en pantalla.</Text>
      </View>

      {/* Image */}
      <View style={styles.card}>
        <Text style={styles.label}>Image</Text>
        <Image
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          style={{ width: 60, height: 60, marginTop: 10 }}
        />
      </View>

      {/* TextInput */}
      <View style={styles.card}>
        <Text style={styles.label}>TextInput</Text>
        <TextInput placeholder="Escribe algo..." style={styles.input} />
      </View>

      {/* Button */}
      <View style={styles.card}>
        <Text style={styles.label}>Button</Text>
        <Button title="Presionar" onPress={() => {}} />
      </View>

      {/* Switch */}
      <View style={styles.card}>
        <Text style={styles.label}>Switch</Text>
        <Switch
          value={switchValue}
          onValueChange={() => setSwitchValue(!switchValue)}
        />
      </View>

      {/* ActivityIndicator */}
      <View style={styles.card}>
        <Text style={styles.label}>ActivityIndicator</Text>
        <ActivityIndicator size="large" />
      </View>

      {/* Pressable */}
      <View style={styles.card}>
        <Text style={styles.label}>Pressable</Text>
        <Pressable
          style={styles.pressable}
          onPress={() => console.log("Presionado")}
        >
          <Text style={styles.pressableText}>Tocame</Text>
        </Pressable>
      </View>

      {/* TouchableOpacity */}
      <View style={styles.card}>
        <Text style={styles.label}>TouchableOpacity</Text>
        <TouchableOpacity
          style={styles.touchable}
          onPress={() => console.log("Touchable presionado")}
        >
          <Text style={styles.touchableText}>Presionar</Text>
        </TouchableOpacity>
      </View>

      {/* FlatList */}
      <View style={styles.card}>
        <Text style={styles.label}>FlatList</Text>
        <FlatList
          data={frutas}
          renderItem={({ item }) => <Text>• {item}</Text>}
          keyExtractor={(item) => item}
        />
      </View>

      {/* SectionList */}
      <View style={styles.card}>
        <Text style={styles.label}>SectionList</Text>
        <SectionList
          sections={secciones}
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionHeader}>{section.title}</Text>
          )}
          renderItem={({ item }) => <Text>– {item}</Text>}
          keyExtractor={(item, index) => item + index}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 40,
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    margin: 10,
    borderRadius: 12,
    elevation: 3,
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  pressable: {
    backgroundColor: "#4b7bec",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  pressableText: {
    color: "#fff",
    textAlign: "center",
  },
  touchable: {
    backgroundColor: "#20bf6b",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  touchableText: {
    color: "#fff",
    textAlign: "center",
  },
  sectionHeader: {
    fontWeight: "bold",
    marginTop: 10,
  },
});

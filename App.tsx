import { useState } from "react";
import { StyleSheet, Text, View, Modal, Pressable } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.centeredContainer}>
        <StatusBar style="auto" />

        <Modal
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}
        >
          <View style={styles.centeredContainer}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>This is modal...</Text>
              <Pressable onPress={() => setModalVisible(!modalVisible)}>
                <Text style={styles.modalButton}>Close</Text>
              </Pressable>
            </View>
          </View>
        </Modal>

        <Pressable onPress={() => setModalVisible(!modalVisible)}>
          <Text>Show modal message</Text>
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  centeredContainer: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  modalView: {
    alignSelf: "stretch",
    gap: 48,
    padding: 24,
    backgroundColor: "#fbfafb",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    elevation: 4,
  },

  modalText: {
    textAlign: "center",
  },

  modalButton: {
    textAlign: "center",
    fontWeight: "bold",
  },
});

import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Observation } from "../types/observation";

type Props = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; description?: string; imageUri?: string }) => void;
  onDelete?: () => void;
  observation?: Observation;
  title: string;
};

export default function ObservationModal({
  visible,
  onClose,
  onSubmit,
  onDelete,
  observation,
  title,
}: Props) {
  const [name, setName] = useState(observation?.name ?? "");
  const [description, setDescription] = useState(observation?.description ?? "");
  const [imageUri, setImageUri] = useState<string | undefined>(undefined);

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleTakePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (permission.status !== "granted") {
      alert("Permission caméra refusée");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    onSubmit({ name, description, imageUri });
    setName("");
    setDescription("");
    setImageUri(undefined);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>{title}</Text>

          <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
            <TextInput
              style={styles.input}
              placeholder="Nom de l'observation"
              value={name}
              onChangeText={setName}
            />

            <TextInput
              style={[styles.input, styles.multiline]}
              placeholder="Description"
              value={description}
              onChangeText={setDescription}
              multiline
            />

            {/* Aperçu de l’image */}
            {imageUri && (
              <Image source={{ uri: imageUri }} style={styles.preview} />
            )}

            {/* Boutons image */}
            <View style={styles.row}>
              <TouchableOpacity style={styles.button} onPress={handleTakePhoto}>
                <Text style={styles.buttonText}>📷 Prendre une photo</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handlePickImage}>
                <Text style={styles.buttonText}>🖼️ Choisir une image</Text>
              </TouchableOpacity>
            </View>

            {/* Actions */}
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitText}>Valider</Text>
            </TouchableOpacity>

            {onDelete && (
              <TouchableOpacity
                style={[styles.submitButton, styles.deleteButton]}
                onPress={onDelete}
              >
                <Text style={styles.submitText}>Supprimer</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.cancel}>Annuler</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  container: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    maxHeight: "80%",
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  multiline: { height: 80, textAlignVertical: "top" },
  row: { flexDirection: "row", justifyContent: "space-between" },
  button: {
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
    flex: 1,
    marginHorizontal: 2,
  },
  buttonText: { textAlign: "center" },
  preview: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  submitButton: {
    backgroundColor: "#007AFF",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  deleteButton: { backgroundColor: "red" },
  submitText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  cancel: { textAlign: "center", marginTop: 12, color: "#007AFF" },
});

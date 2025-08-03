import { useState } from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  TextInput,
} from "react-native";
import { Feather } from "@expo/vector-icons";

export default function TodoItem({
  item,
  onPressCheck,
  onDelete,
  onEdit,
}: any) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(item.title);

  return (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={() => onPressCheck(item.id)}
        style={styles.checkIcon}
      >
        <Feather
          name={item.completed ? "check-square" : "square"}
          size={24}
          color={item.completed ? "green" : "gray"}
        />
      </TouchableOpacity>

      {editing ? (
        <TextInput
          value={text}
          onChangeText={setText}
          onBlur={() => {
            setEditing(false);
            onEdit(item.id, text);
          }}
          style={styles.input}
        />
      ) : (
        <TouchableOpacity
          onLongPress={() => setEditing(true)}
          style={{ flex: 1 }}
        >
          <Text style={[styles.text, item.completed && styles.checked]}>
            {item.title}
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <Feather name="trash-2" size={20} color="red" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
    gap: 10,
  },
  checkIcon: {
    paddingRight: 6,
  },
  text: {
    fontSize: 16,
    fontFamily: "Poppins",
  },
  checked: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  input: {
    fontSize: 16,
    borderBottomWidth: 1,
    fontFamily: "Poppins",
    flex: 1,
  },
});

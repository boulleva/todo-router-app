import { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList, StyleSheet } from "react-native";
import TodoItem from "@/components/TodoItem";
import { fetchTodos } from "../api/todoApi";
import { useRouter } from "expo-router";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";

export default function Home() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<any[]>([]);
  const router = useRouter();

  const addTodo = () => {
    if (task.trim()) {
      setTodos((prev) => [
        ...prev,
        { id: Date.now(), title: task, completed: false },
      ]);
      setTask("");
    }
  };

  const toggleComplete = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: number, newText: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, title: newText } : todo))
    );
  };

  useEffect(() => {
    fetchTodos().then((data) =>
      setTodos(data.map((t: any) => ({ ...t, completed: false })))
    );
  }, []);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.heading}>
        To-Do List
      </ThemedText>
      <TextInput
        placeholder="Tulis tugas..."
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />
      <View style={styles.buttonWrapper}>
        <Button title="Tambah Tugas" onPress={addTodo} />
      </View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onPressCheck={toggleComplete}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
  },
  heading: {
    fontSize: 24,
    marginBottom: 12,
    fontFamily: "PoppinsBold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontFamily: "Poppins",
  },
  buttonWrapper: {
    marginBottom: 20,
  },
  list: {
    gap: 10,
  },
});

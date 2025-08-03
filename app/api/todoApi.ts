import axios from "axios";

export async function fetchTodos() {
  try {
    const res = await axios.get(
      "https://jsonplaceholder.typicode.com/todos?_limit=5"
    );
    return res.data.map((todo: any) => ({
      id: todo.id,
      title: todo.title,
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
}

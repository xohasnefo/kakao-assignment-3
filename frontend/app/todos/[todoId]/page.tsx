import { getTodo } from "../actions";
import EditForm from "./EditForm";

export default async function EditTodoPage(props: { params: any }) {
  const resolvedParams = await props.params;
  const todoId = resolvedParams?.todoId;

  const todo = await getTodo(todoId);

  return <EditForm todo={todo} />;
}
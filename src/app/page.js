import { mergeClassNames } from "@/utils/classNames";
import Header from "./components/Header/Header";
import DisplayTodos from "./components/DisplayTodos/DisplayTodos";
import AddTodo from "./components/AddTodo/AddTodo";
export default function Home() {
  return (
    <div className={mergeClassNames(
      "max-w-md mx-auto bg-slate-50 min-h-screen px-4 py-5",
      "grid grid-cols-1 gap-x-4 grid-rows-[auto_auto_auto_1fr] "
    )}>
      <Header/>
      <AddTodo/>
      <hr className="border-slate-400"/>
      <DisplayTodos/>
    </div>
  );
}

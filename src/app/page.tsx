"use client";

import { useState } from "react";
import styles from "./page.module.css";

type Task = {
  id: number;
  text: string;
  done: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    const text = input.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setInput("");
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) addTask();
  };

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.title}>ToDoリスト</h1>
          {tasks.length > 0 && (
            <span className={styles.badge}>
              残り {remaining} / {tasks.length}
            </span>
          )}
        </header>

        <div className={styles.inputRow}>
          <input
            className={styles.input}
            type="text"
            placeholder="タスクを入力..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={100}
          />
          <button
            className={styles.addBtn}
            onClick={addTask}
            disabled={!input.trim()}
            aria-label="タスクを追加"
          >
            追加
          </button>
        </div>

        {tasks.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>✓</span>
            <p>タスクがありません</p>
            <p className={styles.emptyHint}>上のフォームから追加してください</p>
          </div>
        ) : (
          <ul className={styles.list}>
            {tasks.map((task) => (
              <li key={task.id} className={`${styles.item} ${task.done ? styles.itemDone : ""}`}>
                <button
                  className={`${styles.checkbox} ${task.done ? styles.checkboxChecked : ""}`}
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.done ? "未完了に戻す" : "完了にする"}
                >
                  {task.done && (
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                      <path d="M1 5l3.5 3.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
                <span className={styles.taskText}>{task.text}</span>
                <button
                  className={styles.deleteBtn}
                  onClick={() => deleteTask(task.id)}
                  aria-label="削除"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}

        {tasks.length > 0 && tasks.some((t) => t.done) && (
          <div className={styles.footer}>
            <button
              className={styles.clearBtn}
              onClick={() => setTasks((prev) => prev.filter((t) => !t.done))}
            >
              完了済みを削除
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

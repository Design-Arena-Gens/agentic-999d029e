"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import * as rrweb from "rrweb";

export default function Demo() {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [events, setEvents] = useState<any[]>([]);
  const [stopFn, setStopFn] = useState<(() => void) | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [todos, setTodos] = useState<string[]>([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    const eventsArray: any[] = [];
    const startTime = Date.now();

    const stop = rrweb.record({
      emit(event) {
        eventsArray.push(event);
      },
    });

    setEvents(eventsArray);
    setStopFn(() => stop);
    setIsRecording(true);

    return () => {
      if (stop) {
        stop();
        const duration = Date.now() - startTime;
        saveSession(eventsArray, duration);
      }
    };
  }, []);

  const saveSession = (eventsArray: any[], duration: number) => {
    const session = {
      id: Date.now().toString(),
      userId: `user_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      duration,
      events: eventsArray.length,
      url: "/demo",
      eventData: eventsArray,
    };

    const existingSessions = localStorage.getItem("customerSessions");
    const sessions = existingSessions ? JSON.parse(existingSessions) : [];
    sessions.push(session);
    localStorage.setItem("customerSessions", JSON.stringify(sessions));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted! (Demo only)");
    setFormData({ name: "", email: "", message: "" });
  };

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, newTodo]);
      setNewTodo("");
    }
  };

  const removeTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleEndSession = () => {
    if (stopFn) {
      stopFn();
      setIsRecording(false);
    }
    router.push("/");
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {isRecording && (
                  <span className="flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                )}
                <h1 className="text-2xl font-bold text-gray-900">
                  Demo Site - Customer Session Recording
                </h1>
              </div>
            </div>
            <button
              onClick={handleEndSession}
              className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2 rounded-lg font-medium transition"
            >
              End Session & Return
            </button>
          </div>
          <p className="text-gray-600 mt-2">
            This is a demo site to record customer interactions. Try clicking,
            typing, and scrolling. Events: {events.length}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">
              Contact Form
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your message here..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition"
              >
                Submit
              </button>
            </form>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">
              Todo List
            </h2>
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addTodo()}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Add a new todo..."
                />
                <button
                  onClick={addTodo}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition"
                >
                  Add
                </button>
              </div>
              <div className="space-y-2">
                {todos.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    No todos yet. Add one above!
                  </p>
                ) : (
                  todos.map((todo, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <span className="text-gray-900">{todo}</span>
                      <button
                        onClick={() => removeTodo(index)}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">
            Interactive Elements
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-medium transition">
              Button 1
            </button>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition">
              Button 2
            </button>
            <button className="bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-lg font-medium transition">
              Button 3
            </button>
            <button className="bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-medium transition">
              Button 4
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

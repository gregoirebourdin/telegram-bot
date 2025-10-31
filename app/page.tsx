"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [convos, setConvos] = useState([]);

  const fetchConvos = async () => {
    const { data } = await axios.get("http://localhost:8000/conversations");
    setConvos(data);
  };

  const disable = async (id: string) => {
    await axios.post(`http://localhost:8000/disable/${id}`);
    fetchConvos();
  };

  useEffect(() => {
    fetchConvos();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Conversations</h1>
      <div className="space-y-4">
        {convos.map((u: any) => (
          <div key={u.id} className="border rounded-lg p-4 shadow">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-semibold">{u.name}</h2>
                <p className="text-sm text-gray-500">
                  {u.messages?.slice(-1)[0]?.content || "Aucun message"}
                </p>
              </div>
              <button
                className={`px-3 py-1 rounded ${
                  u.manual_mode ? "bg-green-500 text-white" : "bg-gray-200"
                }`}
                onClick={() => disable(u.id)}
              >
                {u.manual_mode ? "Manuel ✅" : "Désactiver bot"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import rrwebPlayer from "rrweb-player";
import "rrweb-player/dist/style.css";

export default function ReplayPage() {
  const params = useParams();
  const router = useRouter();
  const playerRef = useRef<HTMLDivElement>(null);
  const [session, setSession] = useState<any>(null);
  const [player, setPlayer] = useState<any>(null);

  useEffect(() => {
    const sessionId = params.id as string;
    const storedSessions = localStorage.getItem("customerSessions");

    if (storedSessions) {
      const sessions = JSON.parse(storedSessions);
      const foundSession = sessions.find((s: any) => s.id === sessionId);

      if (foundSession) {
        setSession(foundSession);
      } else {
        router.push("/");
      }
    } else {
      router.push("/");
    }
  }, [params.id, router]);

  useEffect(() => {
    if (session && playerRef.current && !player) {
      const newPlayer = new rrwebPlayer({
        target: playerRef.current,
        props: {
          events: session.eventData,
          width: 1024,
          height: 768,
          autoPlay: false,
          showController: true,
          speedOption: [1, 2, 4, 8],
        },
      });
      setPlayer(newPlayer);
    }

    return () => {
      if (player) {
        player.pause();
      }
    };
  }, [session, player]);

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => router.push("/")}
            className="text-blue-600 hover:text-blue-800 font-medium mb-4"
          >
            ← Back to Sessions
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Session Replay
          </h1>
          <p className="text-gray-600">
            Reviewing session from {session.userId}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium mb-1">User ID</h3>
            <p className="text-lg font-semibold text-gray-900">
              {session.userId}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium mb-1">
              Timestamp
            </h3>
            <p className="text-lg font-semibold text-gray-900">
              {formatDate(session.timestamp)}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium mb-1">
              Duration
            </h3>
            <p className="text-lg font-semibold text-gray-900">
              {formatDuration(session.duration)}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium mb-1">Events</h3>
            <p className="text-lg font-semibold text-gray-900">
              {session.events}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Playback
          </h2>
          <div
            ref={playerRef}
            className="flex justify-center items-center bg-gray-100 rounded-lg overflow-hidden"
          />
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Tip:</strong> Use the controls below the replay to play,
              pause, and adjust playback speed. You can also click on the
              timeline to jump to specific moments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

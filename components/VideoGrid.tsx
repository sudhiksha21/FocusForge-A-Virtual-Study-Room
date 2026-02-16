import React, { useRef, useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

interface VideoGridProps {
  isMuted: boolean;
}

const VideoGrid: React.FC<VideoGridProps> = ({ isMuted }) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const peerRef = useRef<RTCPeerConnection | null>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [roomId, setRoomId] = useState<string>("");
  const [inputRoom, setInputRoom] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  // 🎥 1. Setup Camera
  useEffect(() => {
    async function setupCamera() {
      try {
        const userStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        setStream(userStream);

        if (localVideoRef.current) {
          localVideoRef.current.srcObject = userStream;
        }
      } catch (err) {
        setError("Camera access denied.");
      }
    }

    setupCamera();
  }, []);

  // 🔊 2. Handle mute toggle
  useEffect(() => {
    if (stream) {
      stream.getAudioTracks().forEach((track) => {
        track.enabled = !isMuted;
      });
    }
  }, [isMuted, stream]);

  // 🌐 3. Setup WebRTC when room + stream ready
  useEffect(() => {
    if (!stream || !roomId) return;

    const peer = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    peerRef.current = peer;

    // Add local tracks
    stream.getTracks().forEach((track) => {
      peer.addTrack(track, stream);
    });

    // Remote stream
    peer.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    // ICE handling
    peer.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", {
          roomId,
          candidate: event.candidate,
        });
      }
    };

    // Join room
    socket.emit("join-room", roomId);

    socket.on("user-joined", async () => {
      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);
      socket.emit("offer", { roomId, offer });
    });

    socket.on("offer", async (offer) => {
      await peer.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await peer.createAnswer();
      await peer.setLocalDescription(answer);
      socket.emit("answer", { roomId, answer });
    });

    socket.on("answer", async (answer) => {
      await peer.setRemoteDescription(new RTCSessionDescription(answer));
    });

    socket.on("ice-candidate", async (candidate) => {
      try {
        await peer.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (err) {
        console.error("ICE error:", err);
      }
    });

    return () => {
      peer.close();
      socket.off("user-joined");
      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");
    };
  }, [stream, roomId]);

  // 🏠 Create room
  const createRoom = () => {
    const newRoom = Math.random().toString(36).substring(2, 8);
    setRoomId(newRoom);
  };

  // 🚪 Join room
  const joinRoom = () => {
    if (inputRoom.trim() !== "") {
      setRoomId(inputRoom.trim());
    }
  };

  return (
    <div className="space-y-4">

      {/* Room Controls */}
      <div className="flex gap-2">
        <button
          onClick={createRoom}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg"
        >
          Create Room
        </button>

        <input
          value={inputRoom}
          onChange={(e) => setInputRoom(e.target.value)}
          placeholder="Enter Room Code"
          className="px-3 py-2 border rounded-lg text-black"
        />

        <button
          onClick={joinRoom}
          className="px-4 py-2 bg-green-500 text-white rounded-lg"
        >
          Join
        </button>
      </div>

      {roomId && (
        <p className="text-sm">
          Connected to Room: <strong>{roomId}</strong>
        </p>
      )}

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* Local */}
        <div className="relative rounded-2xl overflow-hidden aspect-video border shadow-sm">
          {error ? (
            <div className="absolute inset-0 flex items-center justify-center text-sm">
              {error}
            </div>
          ) : (
            <video
              ref={localVideoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover mirror"
            />
          )}
        </div>

        {/* Remote */}
        <div className="relative rounded-2xl overflow-hidden aspect-video border shadow-sm">
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  );
};

export default VideoGrid;

"use client";

import { useState, useEffect } from "react";
import { Search, Send, Phone } from "lucide-react";

interface Message {
  id: string;
  from: string;
  to: string;
  body: string;
  direction: "inbound" | "outbound";
  createdAt: Date;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedThread, setSelectedThread] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Replace with actual API call
    setLoading(false);
    setMessages([]);
  }, []);

  const handleSend = async () => {
    if (!newMessage.trim() || !selectedThread) return;

    // TODO: Replace with actual API call
    const message: Message = {
      id: Date.now().toString(),
      from: "me",
      to: selectedThread,
      body: newMessage,
      direction: "outbound",
      createdAt: new Date(),
    };

    setMessages([...messages, message]);
    setNewMessage("");
  };

  const threads = Array.from(
    new Set(messages.map((m) => (m.direction === "inbound" ? m.from : m.to)))
  );

  const threadMessages = messages.filter(
    (m) => (m.direction === "inbound" ? m.from : m.to) === selectedThread
  );

  return (
    <div className="h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
        <p className="mt-1 text-sm text-gray-600">
          Send and receive SMS messages with your tracked phone numbers.
        </p>
      </div>

      <div className="flex-1 flex border border-gray-200 rounded-lg overflow-hidden bg-white">
        {/* Thread list */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search messages..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full focus:ring-primary focus:border-primary text-sm"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {threads.length === 0 ? (
              <div className="p-4 text-center text-sm text-gray-500">
                No message threads
              </div>
            ) : (
              threads.map((thread) => (
                <button
                  key={thread}
                  onClick={() => setSelectedThread(thread)}
                  className={`w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                    selectedThread === thread ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Phone className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{thread}</p>
                      <p className="text-xs text-gray-500 mt-1">Tap to view messages</p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Message thread */}
        <div className="flex-1 flex flex-col">
          {selectedThread ? (
            <>
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-base font-semibold text-gray-900">{selectedThread}</h3>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {threadMessages.length === 0 ? (
                  <div className="text-center text-sm text-gray-500 py-8">
                    No messages in this thread
                  </div>
                ) : (
                  threadMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.direction === "outbound" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.direction === "outbound"
                            ? "bg-primary text-white"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p className="text-sm">{message.body}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.direction === "outbound" ? "text-blue-100" : "text-gray-500"
                          }`}
                        >
                          {new Date(message.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!newMessage.trim()}
                    className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              Select a conversation to view messages
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


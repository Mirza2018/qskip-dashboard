"use client";

import { useMemo, useState } from "react";
import {
  CheckCheck,
  CircleDot,
  MoreVertical,
  Paperclip,
  Search,
  Send,
  Smile,
} from "lucide-react";

import { Input } from "@/components/ui/input";

type Chat = {
  id: number;
  name: string;
  initials: string;
  color: string;
  preview: string;
  time: string;
  unread: boolean;
  online: boolean;
  messages: Message[];
};

type Message = {
  id: number;
  text: string;
  time: string;
  sender: "user" | "support" | "note";
};

const initialChats: Chat[] = [
  {
    id: 1,
    name: "Liam Gallagher",
    initials: "L",
    color: "bg-rose-600",
    preview: "I bought the £45 VIP Penthouse Skip but the door...",
    time: "3m ago",
    unread: true,
    online: true,
    messages: [
      {
        id: 1,
        sender: "user",
        text: "Hi, I am outside Sky Bar London right now. I bought the £45 VIP Penthouse Skip pass about 20 mins ago.",
        time: "20:32",
      },
      {
        id: 2,
        sender: "user",
        text: "I bought the £45 VIP Penthouse Skip but the doorman said the system wasn’t scanning my QR code.",
        time: "20:34",
      },
      {
        id: 3,
        sender: "note",
        text: "Internal note — checking sensor API health at Sky Bar turnstile 1.",
        time: "20:35",
      },
    ],
  },
  {
    id: 2,
    name: "Marco Rossi (Burger House)",
    initials: "M",
    color: "bg-purple-700",
    preview: "We have a surge in Soho dinner line. Can we boost...",
    time: "12m ago",
    unread: true,
    online: true,
    messages: [
      {
        id: 1,
        sender: "user",
        text: "We have a surge in Soho dinner line. Can we boost the queue capacity?",
        time: "20:20",
      },
    ],
  },
  {
    id: 3,
    name: "Bradley Cooper",
    initials: "B",
    color: "bg-amber-600",
    preview: "Door Tablet Pro firmware 2.4.1 has been pushed to Clu...",
    time: "28m ago",
    unread: false,
    online: true,
    messages: [
      {
        id: 1,
        sender: "user",
        text: "Door Tablet Pro firmware 2.4.1 has been pushed successfully.",
        time: "20:04",
      },
    ],
  },
  {
    id: 4,
    name: "Zara Ahmed",
    initials: "Z",
    color: "bg-rose-600",
    preview: "Thank you for following up, Osman. Looking forward t...",
    time: "45m ago",
    unread: false,
    online: true,
    messages: [
      {
        id: 1,
        sender: "user",
        text: "Thank you for following up. Looking forward to hearing from you.",
        time: "19:50",
      },
    ],
  },
  {
    id: 5,
    name: "Dominic Ward",
    initials: "D",
    color: "bg-rose-600",
    preview: "Disputed multiple pass charges from Friday night ...",
    time: "1h ago",
    unread: true,
    online: true,
    messages: [
      {
        id: 1,
        sender: "user",
        text: "I disputed multiple pass charges from Friday night.",
        time: "19:20",
      },
    ],
  },
];

export default function InboxPage() {
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [activeChatId, setActiveChatId] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [message, setMessage] = useState("");

  const activeChat = chats.find((chat) => chat.id === activeChatId);

  const filteredChats = useMemo(() => {
    return chats.filter((chat) => {
      const matchesSearch = chat.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      const matchesFilter = filter === "all" ? true : chat.unread === true;

      return matchesSearch && matchesFilter;
    });
  }, [chats, searchQuery, filter]);

  const handleSelectChat = (chatId: number) => {
    setActiveChatId(chatId);

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              unread: false,
            }
          : chat,
      ),
    );
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      sender: "support",
      text: message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              preview: message,
            }
          : chat,
      ),
    );

    setMessage("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="h-[calc(100vh-100px)] min-h-[620px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="grid h-full grid-cols-1 lg:grid-cols-[385px_1fr]">
        {/* ================= Sidebar ================= */}
        <aside className="flex h-full flex-col border-r border-slate-200 bg-white">
          {/* Header */}
          <div className="border-b border-slate-200 px-4 py-4">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-800">Chats</h2>

                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-100 px-1 text-xs font-medium text-slate-500">
                  {chats.length}
                </span>
              </div>

              {/* Filter */}
              <div className="flex items-center rounded-lg bg-slate-100 p-1">
                <button
                  onClick={() => setFilter("all")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    filter === "all"
                      ? "bg-white text-slate-800 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  All
                </button>

                <button
                  onClick={() => setFilter("unread")}
                  className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    filter === "unread"
                      ? "bg-white text-slate-800 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Unread
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search or start new chat..."
                className="h-9 border-slate-200 bg-slate-50 pl-9 text-sm"
              />
            </div>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            {filteredChats.map((chat) => {
              const isActive = activeChatId === chat.id;

              return (
                <button
                  key={chat.id}
                  onClick={() => handleSelectChat(chat.id)}
                  className={`relative flex w-full items-center gap-3 border-b border-slate-100 px-4 py-4 text-left transition hover:bg-slate-50 ${
                    isActive ? "bg-blue-50/60" : ""
                  }`}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <span className="absolute left-0 top-0 h-full w-1 rounded-r bg-blue-600" />
                  )}

                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full ${chat.color} text-sm font-semibold text-white`}
                    >
                      {chat.initials}
                    </div>

                    {chat.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                    )}
                  </div>

                  {/* Chat info */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {chat.name}
                      </p>

                      <span className="shrink-0 text-[11px] text-slate-500">
                        {chat.time}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm text-slate-600">
                        {chat.preview}
                      </p>

                      {chat.unread && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* ================= Chat Area ================= */}
        {activeChat ? (
          <main className="flex h-full min-w-0 flex-col bg-slate-50">
            {/* Chat Header */}
            <div className="flex h-[68px] items-center justify-between border-b border-slate-200 bg-white px-5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${activeChat.color} text-sm font-semibold text-white`}
                  >
                    {activeChat.initials}
                  </div>

                  {activeChat.online && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    {activeChat.name}
                  </h3>

                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                    <span className="text-xs text-slate-500">Active now</span>
                  </div>
                </div>
              </div>

              {/* Only More Menu - Call & Video Removed */}
              <button
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="More options"
              >
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-6">
              {/* Today */}
              <div className="mb-6 flex justify-center">
                <span className="rounded-full bg-slate-200 px-4 py-1.5 text-xs font-medium text-slate-500">
                  Today
                </span>
              </div>

              <div className="space-y-3">
                {activeChat.messages.map((item) => {
                  if (item.sender === "note") {
                    return (
                      <div key={item.id} className="flex justify-end">
                        <div className="max-w-[70%] rounded-2xl rounded-br-sm bg-blue-600 px-4 py-3 text-white shadow-sm">
                          <p className="text-sm leading-6">{item.text}</p>

                          <div className="mt-1 flex items-center justify-end gap-1">
                            <span className="text-[10px] text-blue-100">
                              {item.time}
                            </span>

                            <CheckCheck className="h-3.5 w-3.5 text-blue-100" />
                          </div>
                        </div>
                      </div>
                    );
                  }

                  if (item.sender === "support") {
                    return (
                      <div key={item.id} className="flex justify-end">
                        <div className="max-w-[70%] rounded-2xl rounded-br-sm bg-slate-800 px-4 py-3 text-white shadow-sm">
                          <p className="text-sm leading-6">{item.text}</p>

                          <div className="mt-1 flex items-center justify-end gap-1">
                            <span className="text-[10px] text-slate-300">
                              {item.time}
                            </span>

                            <CheckCheck className="h-3.5 w-3.5 text-slate-300" />
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={item.id} className="flex justify-start">
                      <div className="max-w-[70%] rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 shadow-sm">
                        <p className="text-sm leading-6 text-slate-700">
                          {item.text}
                        </p>

                        <div className="mt-1 text-right">
                          <span className="text-[10px] text-slate-400">
                            {item.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Message Input */}
            <div className="border-t border-slate-200 bg-white px-5 py-4">
              <div className="flex items-center gap-3">
                <button
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                  aria-label="Attach file"
                >
                  <Paperclip className="h-5 w-5" />
                </button>

                <button
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                  aria-label="Emoji"
                >
                  <Smile className="h-5 w-5" />
                </button>

                <div className="flex-1">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message..."
                    className="h-10 rounded-full border-slate-200 bg-slate-50 px-4"
                  />
                </div>

                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </main>
        ) : (
          <div className="flex items-center justify-center bg-slate-50">
            <div className="text-center">
              <CircleDot className="mx-auto mb-3 h-10 w-10 text-slate-300" />
              <p className="text-sm text-slate-500">
                Select a conversation to start chatting
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

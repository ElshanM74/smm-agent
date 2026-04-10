"use client";
import { useState } from "react";
import { CalendarDays, Plus, Clock, Trash2 } from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay, isToday } from "date-fns";

interface ScheduledPost {
  id: string;
  platform: "instagram" | "x" | "linkedin";
  caption: string;
  date: Date;
  time: string;
  status: "scheduled" | "published" | "draft";
  imageUrl?: string;
}

const platformColors = { instagram: "#e1306c", x: "#1da1f2", linkedin: "#0077b5" };
const platformIcons = {
  instagram: <span className="text-xs font-bold" style={{ lineHeight: 1 }}>IG</span>,
  x: <span className="text-xs font-bold" style={{ lineHeight: 1 }}>𝕏</span>,
  linkedin: <span className="text-xs font-bold" style={{ lineHeight: 1 }}>in</span>,
};

const MOCK_POSTS: ScheduledPost[] = [
  { id: "1", platform: "instagram", caption: "Summer sale is here! 🌞 Get 30% off...", date: new Date(2026, 3, 10), time: "09:00", status: "published" },
  { id: "2", platform: "linkedin", caption: "We are thrilled to announce our new partnership...", date: new Date(2026, 3, 12), time: "10:30", status: "scheduled" },
  { id: "3", platform: "x", caption: "Big news coming soon 🔥 Stay tuned!", date: new Date(2026, 3, 14), time: "14:00", status: "scheduled" },
  { id: "4", platform: "instagram", caption: "Behind the scenes of our product shoot 📸", date: new Date(2026, 3, 17), time: "16:00", status: "draft" },
  { id: "5", platform: "linkedin", caption: "5 productivity tips for remote teams...", date: new Date(2026, 3, 20), time: "09:00", status: "scheduled" },
  { id: "6", platform: "x", caption: "Thread: How we grew to 10K users in 60 days 🧵", date: new Date(2026, 3, 22), time: "11:00", status: "draft" },
];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1));
  const [posts, setPosts] = useState<ScheduledPost[]>(MOCK_POSTS);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState({ platform: "instagram" as "instagram" | "x" | "linkedin", caption: "", date: "", time: "09:00" });

  const days = eachDayOfInterval({ start: startOfMonth(currentDate), end: endOfMonth(currentDate) });
  const firstDayOffset = getDay(days[0]);

  const postsForDay = (day: Date) => posts.filter((p) => isSameDay(p.date, day));
  const selectedDayPosts = selectedDay ? postsForDay(selectedDay) : [];

  function addPost() {
    if (!newPost.caption || !newPost.date) return;
    const p: ScheduledPost = {
      id: Date.now().toString(),
      platform: newPost.platform,
      caption: newPost.caption,
      date: new Date(newPost.date),
      time: newPost.time,
      status: "scheduled",
    };
    setPosts((prev) => [...prev, p]);
    setShowForm(false);
    setNewPost({ platform: "instagram", caption: "", date: "", time: "09:00" });
  }

  function deletePost(id: string) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  const statusColor = { scheduled: "#a78bfa", published: "#34d399", draft: "#6b7280" };

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <CalendarDays size={22} color="#60a5fa" />
            Content Calendar
          </h1>
          <p style={{ color: "#6b7280" }} className="text-sm">Schedule and manage your posts across all platforms.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={15} />
          New Post
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="col-span-2 card p-5">
          {/* Month Nav */}
          <div className="flex items-center justify-between mb-4">
            <button className="btn-secondary text-xs py-1.5 px-3"
              onClick={() => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() - 1))}>
              ← Prev
            </button>
            <h2 className="text-sm font-semibold text-white">
              {format(currentDate, "MMMM yyyy")}
            </h2>
            <button className="btn-secondary text-xs py-1.5 px-3"
              onClick={() => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() + 1))}>
              Next →
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="text-center text-xs font-medium py-1" style={{ color: "#6b7280" }}>{d}</div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOffset }).map((_, i) => <div key={`empty-${i}`} />)}
            {days.map((day) => {
              const dayPosts = postsForDay(day);
              const isSelected = selectedDay && isSameDay(day, selectedDay);
              return (
                <div key={day.toISOString()}
                  onClick={() => setSelectedDay(isSameDay(day, selectedDay!) ? null : day)}
                  className="rounded-lg p-1.5 cursor-pointer transition-all min-h-14"
                  style={{
                    background: isSelected ? "#7c3aed20" : isToday(day) ? "#1e1e2e" : "transparent",
                    border: `1px solid ${isSelected ? "#7c3aed" : isToday(day) ? "#7c3aed50" : "transparent"}`,
                  }}>
                  <div className="text-xs font-medium mb-1" style={{
                    color: isToday(day) ? "#a78bfa" : isSelected ? "#a78bfa" : "#9ca3af"
                  }}>
                    {format(day, "d")}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {dayPosts.slice(0, 2).map((p) => (
                      <div key={p.id} className="w-full h-1.5 rounded-full" style={{ background: platformColors[p.platform] }} />
                    ))}
                    {dayPosts.length > 2 && (
                      <div className="text-xs" style={{ color: "#6b7280", fontSize: "9px" }}>+{dayPosts.length - 2}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4 pt-4 border-t" style={{ borderColor: "#1e1e2e" }}>
            {Object.entries(platformColors).map(([p, c]) => (
              <div key={p} className="flex items-center gap-1.5 text-xs" style={{ color: "#6b7280" }}>
                <span className="w-2 h-2 rounded-full" style={{ background: c }} />
                {p === "x" ? "X" : p.charAt(0).toUpperCase() + p.slice(1)}
              </div>
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <div className="flex flex-col gap-4">
          {/* Selected Day Posts */}
          {selectedDay && (
            <div className="card p-4">
              <h3 className="text-xs font-semibold text-white mb-3">
                {format(selectedDay, "MMMM d, yyyy")}
              </h3>
              {selectedDayPosts.length === 0 ? (
                <p className="text-xs" style={{ color: "#6b7280" }}>No posts scheduled.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {selectedDayPosts.map((p) => (
                    <div key={p.id} className="border rounded-lg p-3" style={{ borderColor: "#2d2d3d" }}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <span style={{ color: platformColors[p.platform] }}>{platformIcons[p.platform]}</span>
                          <span className="text-xs font-medium" style={{ color: "#9ca3af" }}>{p.platform === "x" ? "X" : p.platform}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs flex items-center gap-1" style={{ color: "#6b7280" }}>
                            <Clock size={10} /> {p.time}
                          </span>
                          <button onClick={() => deletePost(p.id)} style={{ color: "#6b7280" }}>
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: "#d1d5db" }}>{p.caption}</p>
                      <span className="text-xs mt-1.5 inline-block" style={{ color: statusColor[p.status] }}>
                        ● {p.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Upcoming Posts */}
          <div className="card p-4">
            <h3 className="text-xs font-semibold text-white mb-3">Upcoming Posts</h3>
            <div className="flex flex-col gap-2">
              {posts
                .filter((p) => p.status !== "published")
                .sort((a, b) => a.date.getTime() - b.date.getTime())
                .slice(0, 5)
                .map((p) => (
                  <div key={p.id} className="flex items-start gap-2">
                    <span style={{ color: platformColors[p.platform] }} className="mt-0.5">{platformIcons[p.platform]}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs truncate" style={{ color: "#d1d5db" }}>{p.caption}</p>
                      <p className="text-xs" style={{ color: "#6b7280" }}>{format(p.date, "MMM d")} · {p.time}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Post Modal */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ background: "rgba(0,0,0,0.7)" }}
          onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="card p-6 w-full max-w-md">
            <h2 className="text-sm font-semibold text-white mb-4">Schedule New Post</h2>
            <div className="flex flex-col gap-3">
              <div>
                <label className="label">Platform</label>
                <select className="select" value={newPost.platform}
                  onChange={(e) => setNewPost((f) => ({ ...f, platform: e.target.value as "instagram" | "x" | "linkedin" }))}>
                  <option value="instagram">Instagram</option>
                  <option value="x">X (Twitter)</option>
                  <option value="linkedin">LinkedIn</option>
                </select>
              </div>
              <div>
                <label className="label">Caption</label>
                <textarea className="input" rows={4} placeholder="Write your post caption..."
                  value={newPost.caption} onChange={(e) => setNewPost((f) => ({ ...f, caption: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Date</label>
                  <input type="date" className="input" value={newPost.date}
                    onChange={(e) => setNewPost((f) => ({ ...f, date: e.target.value }))} />
                </div>
                <div>
                  <label className="label">Time</label>
                  <input type="time" className="input" value={newPost.time}
                    onChange={(e) => setNewPost((f) => ({ ...f, time: e.target.value }))} />
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <button className="btn-secondary flex-1 justify-center" onClick={() => setShowForm(false)}>Cancel</button>
                <button className="btn-primary flex-1 justify-center" onClick={addPost}>
                  <Plus size={14} />
                  Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

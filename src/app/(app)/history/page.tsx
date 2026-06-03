"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";
import { Trash2, ExternalLink, Lock } from "lucide-react";
import { toast } from "sonner";

interface HistoryItem {
  _id: string;
  url: string;
  title: string;
  thumbnail: string;
  platform: string;
  quality: string;
  format: string;
  fileSize: number;
  status: "pending" | "processing" | "done" | "failed";
  createdAt: string;
}

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<"auth" | "fetch" | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    checkAuthAndFetch();
  }, [page]);

  const checkAuthAndFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      await api.get("/auth/me");
      await fetchHistory();
    } catch (err: any) {
      setError("auth");
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await api.get(`/users/history?page=${page}&limit=20`);
      setHistory(res.data.data);
      setTotalPages(res.data.pagination.totalPages);
    } catch (err: any) {
      setError("fetch");
    } finally {
      setLoading(false);
    }
  };

  const executeDelete = async () => {
    if (!deleteConfirmId) return;
    try {
      await api.delete(`/users/history/${deleteConfirmId}`);
      setHistory(history.filter((h) => h._id !== deleteConfirmId));
      toast.success("Record deleted successfully");
    } catch (err) {
      toast.error("Failed to delete record");
    } finally {
      setDeleteConfirmId(null);
    }
  };

  const statusColors = {
    pending: "bg-muted text-muted-foreground",
    processing: "bg-blue-500/10 text-blue-500",
    done: "bg-primary/20 text-primary",
    failed: "bg-destructive/10 text-destructive",
  };

  const formatSize = (bytes: number) => {
    if (!bytes) return "-";
    const mb = bytes / (1024 * 1024);
    return mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`;
  };

  if (error === "auth") {
    return (
      <div className="max-w-5xl mx-auto w-full p-6 mt-20 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-card border border-border rounded-full flex items-center justify-center mb-6 shadow-xl">
          <Lock className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-serif font-bold mb-4">Sign in Required</h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8">
          You need to be signed in to view your download history and manage your files.
        </p>
        <Link 
          href="/login" 
          className="px-8 py-3.5 bg-primary text-primary-foreground font-bold rounded-full hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg"
        >
          Sign In Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto w-full p-6 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif font-bold">Download History</h1>
        <div className="text-sm text-muted-foreground font-medium bg-card px-4 py-2 rounded-lg border border-border shadow-sm">
          Page {page} of {totalPages}
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background/50 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4 w-24">Thumbnail</th>
                <th className="px-6 py-4">Title & Platform</th>
                <th className="px-6 py-4">Size</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-muted-foreground font-medium">Loading history...</td>
                </tr>
              ) : history.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-muted-foreground font-medium">No download history found</td>
                </tr>
              ) : (
                history.map((item) => (
                  <tr key={item._id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      {item.thumbnail ? (
                        <img src={item.thumbnail} alt="" className="w-16 h-10 object-cover rounded-md shadow-sm" />
                      ) : (
                        <div className="w-16 h-10 bg-muted rounded-md shadow-sm"></div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold mb-1 line-clamp-1">{item.title || "Untitled Video"}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-2 mb-1.5">
                        <span className="flex items-center gap-1 font-medium text-foreground">
                          {item.platform}
                        </span>
                        <span>· {item.quality}</span>
                        {item.format && <span className="uppercase text-primary font-bold bg-primary/10 px-1.5 py-0.5 rounded text-[10px]">
                          {item.format}
                        </span>}
                        <a href={item.url} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <div className="text-xs text-muted-foreground/60 font-medium">
                        {new Date(item.createdAt).toLocaleString(undefined, {
                          year: 'numeric', month: 'short', day: 'numeric', 
                          hour: '2-digit', minute: '2-digit'
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-muted-foreground">
                      {formatSize(item.fileSize)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full ${statusColors[item.status]}`}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setDeleteConfirmId(item._id)}
                        className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                        title="Delete record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Delete Record</h3>
              <p className="text-muted-foreground text-sm">
                Are you sure you want to delete this video from your history? This action cannot be undone.
              </p>
            </div>
            <div className="flex border-t border-border bg-muted/50">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 px-4 py-3.5 font-bold text-muted-foreground hover:bg-muted transition-colors border-r border-border"
              >
                Cancel
              </button>
              <button
                onClick={executeDelete}
                className="flex-1 px-4 py-3.5 font-bold text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 bg-card border border-border rounded-lg disabled:opacity-50 font-medium hover:bg-muted transition-colors"
          >
            Previous
          </button>
          
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-10 h-10 rounded-lg font-bold transition-colors shadow-sm ${
                page === i + 1 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-card border border-border hover:bg-muted text-foreground"
              }`}
            >
              {i + 1}
            </button>
          ))}
          
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-card border border-border rounded-lg disabled:opacity-50 font-medium hover:bg-muted transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

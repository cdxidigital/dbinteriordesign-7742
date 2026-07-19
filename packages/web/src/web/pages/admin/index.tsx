import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authClient } from "../../lib/auth";
import { api } from "../../lib/api";
import { Loader2, LogOut, Trash2, Upload, Plus } from "lucide-react";

type Project = {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  sortOrder: number;
};

function ProjectCard({ project }: { project: Project }) {
  const queryClient = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState(project.title);
  const [subtitle, setSubtitle] = useState(project.subtitle);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const save = useMutation({
    mutationFn: async (imageKey?: string) => {
      const res = await api.projects[":id"].$put({
        param: { id: String(project.id) },
        json: { title, subtitle, ...(imageKey ? { imageKey } : {}) },
      });
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-projects"] }),
  });

  const remove = useMutation({
    mutationFn: async () => {
      await api.projects[":id"].$delete({ param: { id: String(project.id) } });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-projects"] }),
  });

  const handleFile = async (file: File) => {
    setUploading(true);
    setPreview(URL.createObjectURL(file));
    try {
      const presign = await api.projects.upload.presign.$post({
        json: { filename: file.name, contentType: file.type },
      });
      const { url, key } = await presign.json();
      await fetch(url, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
      await save.mutateAsync(key);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="border border-[var(--sand)] bg-white p-5 flex flex-col gap-4">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--parchment)] group">
        <img
          src={preview ?? project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        {uploading && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Loader2 className="text-white animate-spin" size={28} />
          </div>
        )}
        <button
          onClick={() => fileRef.current?.click()}
          className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-white"
        >
          <Upload size={22} />
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="border-b border-[var(--sand)] focus:border-[var(--brass)] outline-none py-2 text-[var(--ink)] font-serif-display text-lg transition-colors"
      />
      <input
        value={subtitle}
        onChange={(e) => setSubtitle(e.target.value)}
        placeholder="Subtitle"
        className="border-b border-[var(--sand)] focus:border-[var(--brass)] outline-none py-2 text-[var(--stone)] text-sm transition-colors"
      />

      <div className="flex items-center justify-between mt-1">
        <button
          onClick={() => save.mutate(undefined)}
          disabled={save.isPending}
          className="text-[11px] uppercase tracking-[0.15em] bg-[var(--brass)] hover:bg-[var(--brass-dark)] disabled:opacity-60 text-white px-4 py-2.5 transition-colors flex items-center gap-2"
        >
          {save.isPending && <Loader2 size={13} className="animate-spin" />}
          Save
        </button>
        <button
          onClick={() => confirm("Remove this project?") && remove.mutate()}
          disabled={remove.isPending}
          className="text-[var(--stone)] hover:text-red-600 transition-colors"
          aria-label="Delete project"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const [, navigate] = useLocation();
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: async () => (await api.projects.$get()).json(),
    enabled: !!session,
  });

  const addProject = useMutation({
    mutationFn: async () => {
      const presign = await api.projects.upload.presign.$post({
        json: { filename: "placeholder.jpg", contentType: "image/jpeg" },
      });
      const { key } = await presign.json();
      const res = await api.projects.$post({
        json: { title: "New Project", subtitle: "Add a subtitle", imageKey: key },
      });
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-projects"] }),
  });

  useEffect(() => {
    if (!sessionPending && !session) navigate("/admin/login");
  }, [sessionPending, session, navigate]);

  if (sessionPending || !session) {
    return (
      <div className="min-h-screen bg-[var(--parchment)] flex items-center justify-center">
        <Loader2 className="animate-spin text-[var(--brass)]" size={28} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--parchment)]">
      <header className="border-b border-[var(--sand)] bg-white">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--brass)]">Studio Admin</p>
            <h1 className="font-serif-display text-xl text-[var(--ink)]">Project Gallery</h1>
          </div>
          <button
            onClick={async () => {
              await authClient.signOut();
              navigate("/admin/login");
            }}
            className="flex items-center gap-2 text-[12px] uppercase tracking-[0.15em] text-[var(--stone)] hover:text-[var(--ink)] transition-colors"
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <p className="text-[var(--stone)] text-sm">
            Edit the photos and text shown in the Featured Works section on the site.
          </p>
          <button
            onClick={() => addProject.mutate()}
            disabled={addProject.isPending}
            className="flex items-center gap-2 text-[12px] uppercase tracking-[0.15em] bg-[var(--ink)] hover:bg-black text-white px-4 py-2.5 transition-colors disabled:opacity-60"
          >
            {addProject.isPending ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
            Add Project
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-[var(--brass)]" size={28} />
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {data?.projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

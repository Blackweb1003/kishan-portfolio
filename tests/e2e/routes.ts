export const projectPages: readonly {
  path: string;
  title: string;
  status: string;
  traceable: boolean;
  demo?: { url: string; access: RegExp };
}[] = [
  { path: "/projects/dentdesk", title: "DentDesk", status: "Under development", traceable: false },
  {
    path: "/projects/queueflow",
    title: "QueueFlow",
    status: "Deployed demo",
    traceable: true,
    demo: { url: "https://queueflow-253u.onrender.com", access: /queue board is public.*staff desk requires sign-in/i },
  },
  {
    path: "/projects/roomsync",
    title: "RoomSync",
    status: "Deployed demo",
    traceable: true,
    demo: { url: "https://roomsync-31rw.onrender.com", access: /requires an existing account/i },
  },
  { path: "/projects/smart-resume-analyzer", title: "Smart Resume Analyzer", status: "Local setup documented", traceable: true },
  { path: "/projects/merzado", title: "MERZADO", status: "Local evaluation", traceable: true },
  { path: "/projects/opustracker", title: "OpusTracker", status: "Local demo documented", traceable: true },
  {
    path: "/projects/snippetvault",
    title: "SnippetVault",
    status: "Deployed demo",
    traceable: true,
    demo: { url: "https://snippetvault-wbgs.onrender.com", access: /library requires sign-in/i },
  },
  {
    path: "/projects/findit",
    title: "FindIt",
    status: "Deployed demo",
    traceable: true,
    demo: { url: "https://findit-qztx.onrender.com", access: /listings are public.*require sign-in/i },
  },
  {
    path: "/projects/pulsecheck",
    title: "PulseCheck",
    status: "Monitoring simulation",
    traceable: true,
    demo: { url: "https://pulsecheck-9pfi.onrender.com", access: /simulation workspace requires sign-in/i },
  },
];

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import upload from "../../../assets/upload.png";
import taskService from "../../../services/taskService";
import { ImageIcon, FileText } from "lucide-react";
import toast from "react-hot-toast";

export default function PostCreationWizard() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);

  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState(null);

  const [subreddits, setSubreddits] = useState([]);
  const [subredditSearch, setSubredditSearch] = useState("");
  const [subreddit, setSubreddit] = useState(null);

  const [topic, setTopic] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [proof, setProof] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadingSubreddits, setLoadingSubreddits] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  /* ---------------- LOAD TASKS ---------------- */
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const res = await taskService.getTasks({
          category: "post_creation",
          status: "active",
          limit: 50,
        });
        setTasks(res.data?.data || res.data || []);
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  /* ---------------- LOAD SUBREDDITS ---------------- */
  useEffect(() => {
    if (step !== 1) return;

    const loadSubreddits = async () => {
      setLoadingSubreddits(true);
      try {
        const res = await taskService.getSavedSubreddits();
        setSubreddits(res.data?.data || res.data || []);
      } finally {
        setLoadingSubreddits(false);
      }
    };

    loadSubreddits();
  }, [step]);

  const filteredSubreddits = subreddits.filter((s) =>
    s?.name?.toLowerCase().includes(subredditSearch.toLowerCase())
  );

  /* ---------------- CLOUDINARY ---------------- */
  const uploadToCloudinary = async (file) => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append(
      "upload_preset",
      import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
    );

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
      { method: "POST", body: fd }
    );

    const data = await res.json();
    return data.secure_url;
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      setError("");

      const proofUrl = await uploadToCloudinary(proof);

      const res = await taskService.submitPostCreationTask({
        taskId: task._id,
        subreddit: subreddit.name,
        topic,
        title,
        content,
        proofUrl,
      });


      toast.success('Submission successful');
      navigate(`/user/tasks`);
    } catch (e) {
      toast.error('Only one submission allowed per task.')
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading tasks…</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      <Stepper step={step} />

      {/* STEP 0 — TASKS */}
      {step === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tasks.map((t) => (
            <button
              key={t._id}
              onClick={() => {
                setTask(t);
                setStep(1);
              }}
              className="border rounded-xl p-4 flex justify-between items-center hover:border-black transition"
            >
              <div className="flex items-start gap-3">
                {t.type === "image" ? (
                  <ImageIcon className="text-green-500 mt-1" />
                ) : (
                  <FileText className="text-blue-500 mt-1" />
                )}

                <div className="text-left">
                  <p className="font-semibold">{t.title}</p>
                  <p className="text-xs text-gray-500">
                    {t.type === "image" ? "Image post" : "Text post"}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    r/{t.exampleSubreddit || "reddit"}
                  </p>
                </div>
              </div>

              <div className="text-sm font-semibold text-blue-600">
                ${t.reward}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* STEP 1 — SUBREDDIT */}
      {step === 1 && (
        <Card title="Choose a Subreddit">
          <input
            value={subredditSearch}
            onChange={(e) => setSubredditSearch(e.target.value)}
            placeholder="Search subreddit…"
            className="w-full p-3 border rounded-lg mb-4"
          />

          <div className="max-h-64 overflow-y-auto space-y-2">
            {loadingSubreddits && <p>Loading…</p>}

            {!loadingSubreddits &&
              filteredSubreddits.map((s) => (
                <button
                  key={s._id}
                  onClick={() => setSubreddit(s)}
                  className={`w-full p-3 border rounded-lg flex justify-between ${
                    subreddit?._id === s._id
                      ? "bg-black text-white"
                      : "hover:border-black"
                  }`}
                >
                  <span>r/{s.name}</span>
                  <span className="text-xs opacity-70">
                    {(s.subscribers || 0).toLocaleString()}
                  </span>
                </button>
              ))}
          </div>

          <NextButton disabled={!subreddit} onClick={() => setStep(2)} />
        </Card>
      )}

      {/* STEP 2 — TOPIC */}
      {step === 2 && (
        <Card title="Choose a Topic">
          <div className="grid grid-cols-2 gap-4">
            {(task?.topics || []).map((t) => (
              <button
                key={t.name}
                onClick={() => setTopic(t.name)}
                className={`p-4 border rounded-lg ${
                  topic === t.name ? "bg-black text-white" : ""
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>

          <div className="flex justify-between mt-6">
            <BackButton onClick={() => setStep(1)} />
            <NextButton disabled={!topic} onClick={() => setStep(3)} />
          </div>
        </Card>
      )}

      {/* STEP 3 — SUBMIT */}
      {step === 3 && (
        <Card title="Submit Your Work">
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <div className="text-red-600 font-semibold">⚠</div>
              <div className="flex-1">
                <p className="text-sm text-red-800 font-medium">Error</p>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}

          <input
            placeholder="Post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
          />

          <textarea
            rows={6}
            placeholder="Write your post..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
          />

          <label className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer block mb-6">
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setProof(e.target.files[0])}
            />
            <img src={upload} className="w-16 mx-auto mb-2" />
            {proof ? (
              <div>
                <p className="text-sm font-semibold text-green-600 mb-1">✓ File Uploaded</p>
                <p className="text-xs text-gray-600">{proof.name}</p>
              </div>
            ) : (
              <p className="text-sm font-semibold">Upload Screenshot Proof</p>
            )}
          </label>

          <div className="flex justify-between">
            <BackButton onClick={() => setStep(2)} />
            <button
              disabled={!title || !content || !proof || submitting}
              onClick={handleSubmit}
              className="px-6 py-2 bg-black text-white rounded-lg disabled:opacity-40"
            >
              {submitting ? "Submitting…" : "Submit"}
            </button>
          </div>
        </Card>
      )}
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Stepper({ step }) {
  const steps = ["Task", "Subreddit", "Topic", "Submit"];

  return (
    <div className="flex justify-center mb-10">
      {steps.map((label, i) => (
        <div key={label} className="flex items-center">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border ${
              step >= i
                ? "bg-black text-white border-black"
                : "bg-white text-gray-400 border-gray-300"
            }`}
          >
            {i + 1}
          </div>

          <span
            className={`ml-2 mr-6 text-sm ${
              step >= i ? "text-black" : "text-gray-400"
            }`}
          >
            {label}
          </span>

          {i !== steps.length - 1 && (
            <div
              className={`w-12 h-[2px] mr-6 ${
                step > i ? "bg-black" : "bg-gray-300"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white shadow rounded-xl p-6">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );
}

function NextButton({ onClick, disabled }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className="mt-6 px-6 py-2 bg-black text-white rounded-lg disabled:opacity-40"
    >
      Continue
    </button>
  );
}

function BackButton({ onClick }) {
  return (
    <button onClick={onClick} className="px-6 py-2 border rounded-lg">
      Back
    </button>
  );
}
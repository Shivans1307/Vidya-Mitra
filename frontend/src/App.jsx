import { useEffect, useState } from "react";
import { api } from "./api/client";
import { Header } from "./components/Header";
import { AuthPanel } from "./components/AuthPanel";
import { Dashboard } from "./components/Dashboard";
import { ErrorBanner } from "./components/UI";

const signupDefaults = {
  name: "",
  email: "",
  password: "",
  career_goal: "",
  experience_level: "",
};

const loginDefaults = {
  email: "",
  password: "",
};

const defaultInterview = {
  role: "Data Scientist",
  focus_area: "analytics storytelling",
};

const defaultRoadmap = {
  target_role: "Data Scientist",
  timeline_months: 6,
};

const defaultResumePlan = {
  target_role: "Data Scientist",
};

function App() {
  const [token, setToken] = useState(localStorage.getItem("vidyamitra_token") || "");
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("vidyamitra_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [dashboard, setDashboard] = useState(null);
  const [resumeResult, setResumeResult] = useState(null);
  const [resumePlan, setResumePlan] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [resumePlanForm, setResumePlanForm] = useState(defaultResumePlan);
  const [interviewForm, setInterviewForm] = useState(defaultInterview);
  const [interviewSession, setInterviewSession] = useState(null);
  const [interviewAnswers, setInterviewAnswers] = useState(["", "", ""]);
  const [interviewFeedback, setInterviewFeedback] = useState(null);
  const [roadmapForm, setRoadmapForm] = useState(defaultRoadmap);
  const [careerPlan, setCareerPlan] = useState(null);
  const [authMode, setAuthMode] = useState("signup");
  const [authForm, setAuthForm] = useState(signupDefaults);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    if (!token) return;
    api.dashboard(token)
      .then((data) => {
        setDashboard(data);
        setResumeResult(data.latest_resume);
        setResumePlan(data.latest_resume_plan);
        setInterviewFeedback(data.latest_interview);
        setResumePlanForm({ target_role: data.user.career_goal });
      })
      .catch(() => {
        localStorage.removeItem("vidyamitra_token");
        localStorage.removeItem("vidyamitra_user");
        setToken("");
        setUser(null);
      });
  }, [token]);

  const persistSession = (payload) => {
    setToken(payload.access_token);
    setUser(payload.user);
    localStorage.setItem("vidyamitra_token", payload.access_token);
    localStorage.setItem("vidyamitra_user", JSON.stringify(payload.user));
    setResumePlanForm({ target_role: payload.user.career_goal });
    setRoadmapForm((current) => ({ ...current, target_role: payload.user.career_goal }));
    setInterviewForm((current) => ({ ...current, role: payload.user.career_goal }));
  };

  const refreshDashboard = async (activeToken) => {
    const data = await api.dashboard(activeToken);
    setDashboard(data);
    setResumeResult(data.latest_resume);
    setResumePlan(data.latest_resume_plan);
    setInterviewFeedback(data.latest_interview);
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const payload = authMode === "signup" ? await api.signup(authForm) : await api.login(authForm);
      persistSession(payload);
      await refreshDashboard(payload.access_token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResumeUpload = async (event) => {
    event.preventDefault();
    if (!resumeFile) {
      setError("Choose a resume file first.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await api.uploadResume(resumeFile, token);
      setResumeResult(result);
      setResumePlan(null);
      await refreshDashboard(token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResumePlanGenerate = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await api.resumePlan(resumePlanForm, token);
      setResumePlan(result);
      await refreshDashboard(token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInterviewStart = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const session = await api.startInterview(interviewForm, token);
      setInterviewSession(session);
      setInterviewAnswers(["", "", ""]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInterviewSubmit = async (event) => {
    event.preventDefault();
    if (!interviewSession) return;
    setLoading(true);
    setError("");
    try {
      const feedback = await api.submitInterview(interviewSession.session_id, { answers: interviewAnswers }, token);
      setInterviewFeedback(feedback);
      await refreshDashboard(token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRoadmapGenerate = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await api.careerPlan(roadmapForm, token);
      setCareerPlan(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const signOut = () => {
    localStorage.removeItem("vidyamitra_token");
    localStorage.removeItem("vidyamitra_user");
    setToken("");
    setUser(null);
    setDashboard(null);
    setResumeResult(null);
    setResumePlan(null);
    setInterviewSession(null);
    setInterviewFeedback(null);
    setCareerPlan(null);
    setError("");
  };

  const recommendations = dashboard?.learning_recommendations || [];

  return (
    <>
      <Header user={user} onSignOut={signOut} />
      
      <div className="app-container">
        <ErrorBanner message={error} />

        {!token ? (
          <AuthPanel
            mode={authMode}
            form={authForm}
            onFormChange={(field, value) => setAuthForm({ ...authForm, [field]: value })}
            onSubmit={handleAuthSubmit}
            loading={loading}
            onModeSwitch={() => {
              const nextMode = authMode === "signup" ? "login" : "signup";
              setAuthMode(nextMode);
              setAuthForm(nextMode === "signup" ? signupDefaults : loginDefaults);
              setError("");
            }}
          />
        ) : (
          <Dashboard
            user={user}
            token={token}
            resumeResult={resumeResult}
            resumePlan={resumePlan}
            interviewFeedback={interviewFeedback}
            careerPlan={careerPlan}
            interviewSession={interviewSession}
            interviewAnswers={interviewAnswers}
            recommendations={recommendations}
            loading={loading}
            onResumeUpload={handleResumeUpload}
            onResumePlanGenerate={handleResumePlanGenerate}
            onInterviewStart={handleInterviewStart}
            onInterviewSubmit={handleInterviewSubmit}
            onRoadmapGenerate={handleRoadmapGenerate}
            resumePlanForm={resumePlanForm}
            onResumePlanFormChange={(field, value) => 
              setResumePlanForm({ ...resumePlanForm, [field]: value })
            }
            interviewForm={interviewForm}
            onInterviewFormChange={(field, value) => 
              setInterviewForm({ ...interviewForm, [field]: value })
            }
            roadmapForm={roadmapForm}
            onRoadmapFormChange={(field, value) => 
              setRoadmapForm({ ...roadmapForm, [field]: value })
            }
            onAnswerChange={(index, value) => {
              const next = [...interviewAnswers];
              next[index] = value;
              setInterviewAnswers(next);
            }}
            resumeFile={resumeFile}
            onResumeFileChange={(e) => setResumeFile(e.target.files?.[0] || null)}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
        )}
      </div>
    </>
  );
}

export default App;

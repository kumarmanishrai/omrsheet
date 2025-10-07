import React, { useState } from "react";

export default function OMRSheet() {
  const [numQuestions, setNumQuestions] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [correctAnswers, setCorrectAnswers] = useState({});
  const [questionTypes, setQuestionTypes] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleStart = () => {
    const num = parseInt(numQuestions);
    if (num > 0 && num <= 200) {
      setIsStarted(true);
      const init = {};
      const types = {};
      const correct = {};
      for (let i = 1; i <= num; i++) {
        init[i] = { type: "mcq", selected: [], numerical: "" };
        types[i] = "mcq";
        correct[i] = { type: "mcq", selected: [], numerical: "" };
      }
      setAnswers(init);
      setQuestionTypes(types);
      setCorrectAnswers(correct);
    }
  };

  const toggleOption = (qNum, opt, isCorrect = false) => {
    if (isSubmitted && !isCorrect) return;
    if (isCorrect) {
      setCorrectAnswers((prev) => ({
        ...prev,
        [qNum]: {
          ...prev[qNum],
          selected: prev[qNum].selected.includes(opt)
            ? prev[qNum].selected.filter((o) => o !== opt)
            : [...prev[qNum].selected, opt],
        },
      }));
    } else {
      setAnswers((prev) => ({
        ...prev,
        [qNum]: {
          ...prev[qNum],
          selected: prev[qNum].selected.includes(opt)
            ? prev[qNum].selected.filter((o) => o !== opt)
            : [...prev[qNum].selected, opt],
        },
      }));
    }
  };

  const handleNumericalChange = (qNum, value, isCorrect = false) => {
    if (isSubmitted && !isCorrect) return;
    if (isCorrect) {
      setCorrectAnswers((prev) => ({
        ...prev,
        [qNum]: { ...prev[qNum], numerical: value },
      }));
    } else {
      setAnswers((prev) => ({
        ...prev,
        [qNum]: { ...prev[qNum], numerical: value },
      }));
    }
  };

  const toggleQuestionType = (qNum) => {
    const newType = questionTypes[qNum] === "mcq" ? "numerical" : "mcq";
    setQuestionTypes((prev) => ({ ...prev, [qNum]: newType }));
    setAnswers((prev) => ({
      ...prev,
      [qNum]: { type: newType, selected: [], numerical: "" },
    }));
    setCorrectAnswers((prev) => ({
      ...prev,
      [qNum]: { type: newType, selected: [], numerical: "" },
    }));
  };

  const getQuestionStatus = (qNum) => {
    const ans = answers[qNum];
    const correct = correctAnswers[qNum];
    if (ans.type === "mcq") {
      if (ans.selected.length === 0 || correct.selected.length === 0)
        return "unattempted";
      const a = ans.selected.sort().join(",");
      const c = correct.selected.sort().join(",");
      return a === c ? "correct" : "wrong";
    } else {
      if (!ans.numerical || !correct.numerical) return "unattempted";
      return ans.numerical.trim() === correct.numerical.trim()
        ? "correct"
        : "wrong";
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setNumQuestions("");
    setIsStarted(false);
    setIsSubmitted(false);
    setAnswers({});
    setCorrectAnswers({});
    setQuestionTypes({});
  };

  if (!isStarted) {
    return (
      <div style={styles.startContainer}>
        <div style={styles.card}>
          <div style={styles.iconContainer}>
            <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 style={styles.title}>OMR Practice</h1>
          <p style={styles.subtitle}>Prepare for your exams</p>
          <input
            type="number"
            min="1"
            max="200"
            value={numQuestions}
            onChange={(e) => setNumQuestions(e.target.value)}
            placeholder="Number of questions (1-200)"
            style={styles.input}
          />
          <button style={styles.startButton} onClick={handleStart}>
            Begin Practice
          </button>
        </div>
      </div>
    );
  }

  const questions = Array.from(
    { length: parseInt(numQuestions) },
    (_, i) => i + 1
  );

  const getBgColor = (qNum) => {
    if (!isSubmitted) return "#ffffff";
    const s = getQuestionStatus(qNum);
    if (s === "correct") return "#f0fdf4";
    if (s === "wrong") return "#fef2f2";
    if (s === "unattempted") return "#faf5ff";
    return "#ffffff";
  };

  const getBorderColor = (qNum) => {
    if (!isSubmitted) return "#e5e7eb";
    const s = getQuestionStatus(qNum);
    if (s === "correct") return "#86efac";
    if (s === "wrong") return "#fca5a5";
    if (s === "unattempted") return "#d8b4fe";
    return "#e5e7eb";
  };

  const getStats = () => {
    let correct = 0,
      wrong = 0,
      unattempted = 0;
    for (let i = 1; i <= questions.length; i++) {
      const s = getQuestionStatus(i);
      if (s === "correct") correct++;
      else if (s === "wrong") wrong++;
      else unattempted++;
    }
    return { correct, wrong, unattempted, total: questions.length };
  };

  const stats = isSubmitted ? getStats() : null;

  return (
    <div style={styles.mainContainer}>
      <div style={styles.header}>
        <div>
          <h2 style={styles.headerTitle}>OMR Practice Sheet</h2>
          <p style={styles.headerSubtitle}>{questions.length} Questions</p>
        </div>
        <button onClick={handleReset} style={styles.resetBtn}>
          <svg style={styles.resetIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reset
        </button>
      </div>

      {isSubmitted && stats && (
        <div style={styles.statsContainer}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.total}</div>
            <div style={styles.statLabel}>Total</div>
          </div>
          <div style={{...styles.statCard, ...styles.statCorrect}}>
            <div style={styles.statValue}>{stats.correct}</div>
            <div style={styles.statLabel}>Correct</div>
          </div>
          <div style={{...styles.statCard, ...styles.statWrong}}>
            <div style={styles.statValue}>{stats.wrong}</div>
            <div style={styles.statLabel}>Wrong</div>
          </div>
          <div style={{...styles.statCard, ...styles.statUnattempted}}>
            <div style={styles.statValue}>{stats.unattempted}</div>
            <div style={styles.statLabel}>Unattempted</div>
          </div>
        </div>
      )}

      <div style={styles.grid}>
        <div style={styles.column}>
          <div style={styles.columnHeader}>
            <h3 style={styles.columnTitle}>Your Answers</h3>
            <div style={styles.badge}>Student Response</div>
          </div>
          {questions.map((q) => (
            <div
              key={q}
              style={{
                ...styles.questionBox,
                background: getBgColor(q),
                borderColor: getBorderColor(q),
              }}
            >
              <div style={styles.qHeader}>
                <div style={styles.qNumber}>{q}</div>
                <button
                  onClick={() => toggleQuestionType(q)}
                  disabled={isSubmitted}
                  style={styles.switchBtn}
                >
                  {questionTypes[q] === "mcq" ? "123" : "ABC"}
                </button>
              </div>

              {questionTypes[q] === "mcq" ? (
                <div style={styles.optionRow}>
                  {["A", "B", "C", "D"].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => toggleOption(q, opt)}
                      disabled={isSubmitted}
                      style={{
                        ...styles.optionCircle,
                        background: answers[q]?.selected.includes(opt)
                          ? "#1f2937"
                          : "#ffffff",
                        color: answers[q]?.selected.includes(opt)
                          ? "#ffffff"
                          : "#6b7280",
                        borderColor: answers[q]?.selected.includes(opt)
                          ? "#1f2937"
                          : "#d1d5db",
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={answers[q]?.numerical || ""}
                  onChange={(e) => handleNumericalChange(q, e.target.value)}
                  placeholder="Enter answer"
                  disabled={isSubmitted}
                  style={styles.numInput}
                />
              )}
            </div>
          ))}
        </div>

        <div style={styles.column}>
          <div style={styles.columnHeader}>
            <h3 style={styles.columnTitle}>Answer Key</h3>
            <div style={styles.badgeSuccess}>Correct Response</div>
          </div>
          {questions.map((q) => (
            <div key={q} style={styles.questionBox}>
              <div style={styles.qHeader}>
                <div style={{...styles.qNumber, background: "#059669"}}>
                  {q}
                </div>
                <div style={styles.typeLabel}>
                  {questionTypes[q] === "mcq" ? "MCQ" : "Numerical"}
                </div>
              </div>
              {questionTypes[q] === "mcq" ? (
                <div style={styles.optionRow}>
                  {["A", "B", "C", "D"].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => toggleOption(q, opt, true)}
                      style={{
                        ...styles.optionCircle,
                        background: correctAnswers[q]?.selected.includes(opt)
                          ? "#059669"
                          : "#ffffff",
                        color: correctAnswers[q]?.selected.includes(opt)
                          ? "#ffffff"
                          : "#6b7280",
                        borderColor: correctAnswers[q]?.selected.includes(opt)
                          ? "#059669"
                          : "#d1d5db",
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={correctAnswers[q]?.numerical || ""}
                  onChange={(e) =>
                    handleNumericalChange(q, e.target.value, true)
                  }
                  placeholder="Correct answer"
                  style={styles.numInput}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {!isSubmitted && (
        <div style={styles.submitContainer}>
          <button onClick={handleSubmit} style={styles.submitBtn}>
            Submit & Check Answers
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  startContainer: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  card: {
    background: "#ffffff",
    padding: "48px 40px",
    borderRadius: "24px",
    textAlign: "center",
    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
    maxWidth: "420px",
    width: "90%",
  },
  iconContainer: {
    width: "72px",
    height: "72px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 24px",
  },
  icon: {
    width: "36px",
    height: "36px",
    color: "#ffffff",
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "8px",
    color: "#1f2937",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    color: "#6b7280",
    marginBottom: "32px",
    fontSize: "15px",
  },
  input: {
    width: "100%",
    padding: "16px 20px",
    margin: "24px 0",
    border: "2px solid #e5e7eb",
    borderRadius: "12px",
    fontSize: "15px",
    boxSizing: "border-box",
    transition: "all 0.2s",
    outline: "none",
  },
  startButton: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  mainContainer: {
    minHeight: "100vh",
    background: "#f9fafb",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    paddingBottom: "100px",
  },
  header: {
    background: "#ffffff",
    padding: "24px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #e5e7eb",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1f2937",
    margin: "0 0 4px 0",
    letterSpacing: "-0.5px",
  },
  headerSubtitle: {
    color: "#6b7280",
    margin: 0,
    fontSize: "14px",
  },
  resetBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 20px",
    background: "#ffffff",
    color: "#4b5563",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    fontWeight: "500",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  resetIcon: {
    width: "18px",
    height: "18px",
  },
  statsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
    padding: "24px 32px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  statCard: {
    background: "#ffffff",
    padding: "24px",
    borderRadius: "16px",
    textAlign: "center",
    border: "1px solid #e5e7eb",
  },
  statCorrect: {
    background: "#f0fdf4",
    borderColor: "#86efac",
  },
  statWrong: {
    background: "#fef2f2",
    borderColor: "#fca5a5",
  },
  statUnattempted: {
    background: "#faf5ff",
    borderColor: "#d8b4fe",
  },
  statValue: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: "8px",
  },
  statLabel: {
    fontSize: "13px",
    color: "#6b7280",
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
    padding: "24px 32px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  column: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  columnHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
  },
  columnTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1f2937",
    margin: 0,
  },
  badge: {
    fontSize: "11px",
    fontWeight: "600",
    color: "#4b5563",
    background: "#f3f4f6",
    padding: "4px 12px",
    borderRadius: "20px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  badgeSuccess: {
    fontSize: "11px",
    fontWeight: "600",
    color: "#059669",
    background: "#d1fae5",
    padding: "4px 12px",
    borderRadius: "20px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  questionBox: {
    background: "#ffffff",
    border: "2px solid #e5e7eb",
    borderRadius: "16px",
    padding: "20px",
    transition: "all 0.2s",
  },
  qHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  qNumber: {
    background: "#1f2937",
    color: "#ffffff",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    fontSize: "14px",
  },
  switchBtn: {
    background: "#f3f4f6",
    color: "#4b5563",
    border: "none",
    borderRadius: "8px",
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    transition: "all 0.2s",
  },
  typeLabel: {
    fontSize: "11px",
    color: "#6b7280",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  optionRow: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
  },
  optionCircle: {
    width: "52px",
    height: "52px",
    borderRadius: "50%",
    border: "2px solid #d1d5db",
    background: "#ffffff",
    color: "#6b7280",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  numInput: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: "2px solid #e5e7eb",
    fontSize: "15px",
    boxSizing: "border-box",
    outline: "none",
    transition: "all 0.2s",
  },
  submitContainer: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    background: "#ffffff",
    borderTop: "1px solid #e5e7eb",
    padding: "20px 32px",
    boxShadow: "0 -4px 20px rgba(0,0,0,0.05)",
  },
  submitBtn: {
    width: "100%",
    maxWidth: "600px",
    margin: "0 auto",
    display: "block",
    padding: "18px",
    background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
    color: "#ffffff",
    border: "none",
    borderRadius: "14px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
    boxShadow: "0 4px 12px rgba(5, 150, 105, 0.3)",
  },
};
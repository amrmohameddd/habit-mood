import "./Analysis.css";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useHealth } from "../../store/hooks";
import { clearHealthError } from "../../store/slices";
import AnalysisForm from "../../components/AnalysisComponents/AnalysisForm/AnalysisForm";
import AnalysisResult from "../../components/AnalysisComponents/AnalysisResult/AnalysisResult";

function Analysis() {
  const dispatch = useDispatch();
  const { addRecord, loading, error } = useHealth();
  const [analysisRecord, setAnalysisRecord] = useState(null);

  const handleAnalyze = async (values) => {
    setAnalysisRecord(null);
    dispatch(clearHealthError());

    try {
      const record = await addRecord(values).unwrap();
      setAnalysisRecord(record);
    } catch {
      setAnalysisRecord(null);
    }
  };

  return (
    <div className="analysis-page py-4 py-lg-5">
      <div className="container">
        <div className="analysis-page__header mb-4 mb-lg-5">
          <h1 className="analysis-page__title mb-2">
            Personal Health Analysis
          </h1>
          <p className="analysis-page__subtitle mb-0">
            Complete your daily logs to receive AI-powered insights into your
            wellness trajectory.
          </p>
        </div>

        <div className="analysis-grid row g-4 align-items-stretch">
          <div className="col-lg-5">
            <AnalysisForm onSubmit={handleAnalyze} loading={loading} />
          </div>

          <div className="col-lg-7">
            <AnalysisResult
              record={analysisRecord}
              loading={loading}
              error={error}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analysis;

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useHealth } from "../../store/hooks";
import { getMyRecords } from "../../store/slices";
import AnalysisCard from "../../components/AnalysisComponents/AnalysisCard/AnalysisCard";
import Loader from "../../components/GlobalComponents/Loader/Loader";
import "./AnalysisHistory.css";

function AnalysisHistory() {
  const dispatch = useDispatch();
  const { records, loading, error } = useHealth();

  useEffect(() => {
    dispatch(getMyRecords());
  }, [dispatch]);

  if (loading) {
    return <Loader message="Loading your analysis history..." />;
  }

  return (
    <div className="analysis-history-page py-5">
      <div className="container-lg">
        <div className="analysis-history-header mb-5">
          <h1 className="analysis-history-title">Analysis History</h1>
          <p className="analysis-history-subtitle">
            View all your previous health analysis logs and AI-generated
            insights.
          </p>
        </div>

        {error && (
          <div className="alert alert-danger mb-4" role="alert">
            {error}
          </div>
        )}

        {records && records.length > 0 ? (
          <div className="analysis-history-grid">
            {records.map((record) => (
              <AnalysisCard key={record._id} record={record} />
            ))}
          </div>
        ) : (
          <div className="analysis-history-empty text-center py-5">
            <p className="text-muted">
              No analysis records found. Start by creating your first analysis!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalysisHistory;

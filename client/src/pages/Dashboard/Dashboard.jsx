import { useEffect } from "react";
import "./Dashboard.css";
import { useDashboard, useAuth } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { getDashboard } from "../../store/slices";
import Loader from "../../components/GlobalComponents/Loader/Loader";
import ProfileCard from "../../components/DashboardComponents/ProfileCard/ProfileCard";
import HealthScoreCard from "../../components/DashboardComponents/HealthScoreCard/HealthScoreCard";
import SleepChart from "../../components/DashboardComponents/SleepChart/SleepChart";
import ActivityChart from "../../components/DashboardComponents/ActivityChart/ActivityChart";
import HydrationCard from "../../components/DashboardComponents/HydrationCard/HydrationCard";
import AIInsightsCard from "../../components/DashboardComponents/AIInsightsCard/AIInsightsCard";
import ResultHistory from "../../components/DashboardComponents/ResultHistory/ResultHistory";
import { Link } from "react-router-dom";

function Dashboard() {
  const { dashboardData, loading } = useDashboard();
  const { user } = useAuth();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getDashboard());
  }, [dispatch]); // fetch on mount

  if (loading || !dashboardData || !user)
    return <Loader message="Loading dashboard..." />;

  // Check if user has any health records
  const hasData = dashboardData.history && dashboardData.history.length > 0;

  if (!hasData) {
    return (
      <div className="dashboard-page container-fluid py-5 px-3 px-lg-4">
        <div className="text-center">
          <h2 className="mb-3">Welcome to Your Dashboard!</h2>
          <p className="text-muted fs-5 mb-4">
            Start tracking your health to see insights and progress
          </p>
          <Link to="/analysis" className="btn btn-primary">
            Add Your First Health Record
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page container-fluid py-4 px-3 px-lg-4">
      <div className="row g-3 align-items-stretch mb-3">
        <div className="col-12 col-xl-4 d-flex">
          <ProfileCard user={user} />
        </div>

        <div className="col-12 col-xl-8 d-flex">
          <HealthScoreCard
            averages={dashboardData.averages}
            trend={dashboardData.trend}
          />
        </div>
      </div>

      <div className="row g-3 align-items-stretch mb-3">
        <div className="col-12 col-lg-4 d-flex">
          <SleepChart data={dashboardData.charts.sleep} />
        </div>

        <div className="col-12 col-lg-4 d-flex">
          <HydrationCard averages={dashboardData.averages} />
        </div>

        <div className="col-12 col-lg-4 d-flex">
          <AIInsightsCard ai={dashboardData.ai} />
        </div>
      </div>

      <div className="row g-3 align-items-start">
        <div className="col-12 col-xl-8 d-flex">
          <ActivityChart data={dashboardData.charts.steps} />
        </div>

        <div className="col-12 col-xl-4 d-flex">
          <ResultHistory history={dashboardData.history} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

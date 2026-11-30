
import { useState } from "react";

import {
  ClipboardList,
  Plus,
  CheckCircle2,
  Clock3,
  ClipboardCheck
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function Activities({ user, onLogout, onNavigate, activities, setActivities }) {
  const [showForm, setShowForm] = useState(false);
  const [newActivity, setNewActivity] = useState("");

  // Show demo activities when the list is empty.
  const activityList = activities;

  function addActivity(event) {
    event.preventDefault();

    if (!newActivity.trim()) return;

    const activity = {
      id: Date.now(),
      title: newActivity,
      description: "Personal activity added by you.",
      status: "Pending"
    };

    setActivities([...activityList, activity]);
    setNewActivity("");
    setShowForm(false);
  }

  function completeActivity(id) {
    setActivities(
      activityList.map((activity) =>
        activity.id === id
          ? { ...activity, status: "Completed" }
          : activity
      )
    );
  }

  const completedCount = activityList.filter(
    (activity) => activity.status === "Completed"
  ).length;

  const pendingCount = activityList.filter(
    (activity) => activity.status === "Pending"
  ).length;

  const completionRate =
    activityList.length === 0
      ? 0
      : Math.round((completedCount / activityList.length) * 100);

  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user}
        activePage="My Activities"
        setActivePage={onNavigate}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <Topbar user={user} title="My Activities" />

        <div className="dashboard-content">

          {/* Page heading */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap"
            }}
          >
            <div>
              <h1 className="page-heading">My Activities</h1>

              <p className="page-subtitle">
                Manage your daily business activities.
              </p>
            </div>

            <button
              className="btn btn-primary"
              onClick={() => setShowForm(!showForm)}
            >
              <Plus size={16} />
              Add Activity
            </button>
          </div>

          {/* Add activity form */}
          {showForm && (
            <form
              onSubmit={addActivity}
              className="section-card"
              style={{ marginTop: 22 }}
            >
              <h3 style={{ fontSize: 15, marginBottom: 15 }}>
                Create a new activity
              </h3>

              <input
                className="form-input"
                placeholder="Enter activity name"
                value={newActivity}
                onChange={(event) => setNewActivity(event.target.value)}
                required
              />

              <div
                style={{
                  display: "flex",
                  gap: 10,
                  marginTop: 14
                }}
              >
                <button className="btn btn-primary" type="submit">
                  Save Activity
                </button>

                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Activity statistics */}
          <div className="dashboard-grid" style={{ marginTop: 25 }}>

            <div className="card" style={{ padding: 20 }}>
              <ClipboardList color="#176B45" size={22} />

              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                {activityList.length}
              </h2>

              <p className="page-subtitle">Total activities</p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <CheckCircle2 color="#239B69" size={22} />

              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                {completedCount}
              </h2>

              <p className="page-subtitle">Completed</p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <Clock3 color="#C78B32" size={22} />

              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                {pendingCount}
              </h2>

              <p className="page-subtitle">Pending</p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <ClipboardCheck color="#6878C7" size={22} />

              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                {completionRate}%
              </h2>

              <p className="page-subtitle">Completion rate</p>
            </div>

          </div>

          {/* Activity list */}
          <section className="section-card" style={{ marginTop: 25 }}>
            <h2 className="section-title">Activity List</h2>

            <p className="section-description">
              Complete your activities and keep track of your progress.
            </p>

            {activityList.length === 0 ? (
              <p style={{ padding: 20, color: "#77847C" }}>
                No activities available. Add your first activity.
              </p>
            ) : (
              activityList.map((activity) => (
                <div
                  key={activity.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 15,
                    padding: "18px 0",
                    borderBottom: "1px solid #E7EDE9",
                    flexWrap: "wrap"
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: 14, fontWeight: 700 }}>
                      {activity.title}
                    </h3>

                    <p
                      style={{
                        fontSize: 12,
                        color: "#77847C",
                        marginTop: 6
                      }}
                    >
                      {activity.description}
                    </p>

                    <span
                      className={
                        activity.status === "Completed"
                          ? "badge badge-success"
                          : "badge badge-warning"
                      }
                      style={{
                        display: "inline-block",
                        marginTop: 9
                      }}
                    >
                      {activity.status}
                    </span>
                  </div>

                  {activity.status === "Pending" && (
                    <button
                      className="btn btn-outline"
                      style={{ fontSize: 11 }}
                      onClick={() => completeActivity(activity.id)}
                    >
                      Mark complete
                    </button>
                  )}
                </div>
              ))
            )}
          </section>

        </div>
      </main>
    </div>
  );
}

export default Activities;

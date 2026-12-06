import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Shell } from "./components/Shell";
import { CalendarPage } from "./pages/CalendarPage";
import { ConceptsPage } from "./pages/ConceptsPage";
import { GuidePage } from "./pages/GuidePage";
import { MocksPage } from "./pages/MocksPage";
import { OpenSourcePage } from "./pages/OpenSourcePage";
import { ProgressPage } from "./pages/ProgressPage";
import { SettingsPage } from "./pages/SettingsPage";
import { StoriesPage } from "./pages/StoriesPage";
import { TodayPage } from "./pages/TodayPage";

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<TodayPage />} />
          <Route path="day/:iso" element={<TodayPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="concepts" element={<ConceptsPage />} />
          <Route path="stories" element={<StoriesPage />} />
          <Route path="stories/:id" element={<StoriesPage />} />
          <Route path="open-source" element={<OpenSourcePage />} />
          <Route path="mocks" element={<MocksPage />} />
          <Route path="guide" element={<GuidePage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route
            path="*"
            element={
              <div className="narrow gate">
                <h1 className="topic">That page isn't here.</h1>
                <Link className="btn primary" to="/">
                  Back to today
                </Link>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

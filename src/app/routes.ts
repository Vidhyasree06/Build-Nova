import { createBrowserRouter } from "react-router";
import { LoginPage } from "./components/LoginPage";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { CostEstimation } from "./components/CostEstimation";
import { MaterialOptimization } from "./components/MaterialOptimization";
import { ScheduleOptimization } from "./components/ScheduleOptimization";
import { BlueprintAnalysis } from "./components/BlueprintAnalysis";
import { RiskPrediction } from "./components/RiskPrediction";
import { ProjectMonitoring } from "./components/ProjectMonitoring";
import { ContactHelp } from "./components/ContactHelp";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/app",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "cost-estimation", Component: CostEstimation },
      { path: "material-optimization", Component: MaterialOptimization },
      { path: "schedule", Component: ScheduleOptimization },
      { path: "blueprint", Component: BlueprintAnalysis },
      { path: "risk-prediction", Component: RiskPrediction },
      { path: "monitoring", Component: ProjectMonitoring },
      { path: "contact", Component: ContactHelp },
    ],
  },
]);

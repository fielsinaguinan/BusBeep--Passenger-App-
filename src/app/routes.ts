import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomeScreen } from "./components/HomeScreen";
import { TripStatusScreen } from "./components/TripStatusScreen";
import { NewsScreen } from "./components/NewsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { FareCalculatorScreen } from "./components/FareCalculatorScreen";
import { ComfortReportingScreen } from "./components/ComfortReportingScreen";
import { ActiveTripScreen } from "./components/ActiveTripScreen";
import { TrackPadalaScreen } from "./components/TrackPadalaScreen";
import { LoginScreen } from "./components/LoginScreen";
import { SignUpScreen } from "./components/SignUpScreen";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginScreen
  },
  {
    path: "/signup",
    Component: SignUpScreen
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { 
        index: true, 
        Component: HomeScreen 
      },
      { 
        path: "trip-status/:trackingId", 
        Component: TripStatusScreen 
      },
      {
        path: "fare-calculator",
        Component: FareCalculatorScreen
      },
      {
        path: "active-trip",
        Component: ActiveTripScreen
      },
      {
        path: "track-padala",
        Component: TrackPadalaScreen
      },
      {
        path: "news",
        Component: NewsScreen
      },
      {
        path: "profile",
        Component: ProfileScreen
      }
    ],
  },
  {
    path: "/comfort-report",
    Component: ComfortReportingScreen
  }
]);
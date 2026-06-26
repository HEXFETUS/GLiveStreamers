import { createBrowserRouter, Navigate } from "react-router-dom"
import { BlankLayout } from "@/layouts/BlankLayout"
import { MainLayout } from "@/layouts/MainLayout"
import { AuthLayout } from "@/layouts/AuthLayout"
import { NotFound } from "@/components/common/NotFound"
import { RequireAuth } from "@/components/common/RequireAuth"
import { Login } from "@/features/auth/pages/Login"
import { Dashboard } from "@/features/dashboard/pages/Dashboard"
import { GoLive } from "@/features/dashboard/pages/GoLive"
import { Settings } from "@/features/dashboard/pages/Settings"
import { Landing } from "@/features/home/pages/Landing"
import { LiveNow } from "@/features/livestream/pages/LiveNow"
import { WatchStream } from "@/features/livestream/pages/WatchStream"

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Landing /> },
      { path: "/watch", element: <WatchStream /> },
      { path: "/watch/:roomName", element: <WatchStream /> },
      { path: "/live-now", element: <LiveNow /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [{ path: "/login", element: <Login /> }],
  },
  {
    element: (
      <RequireAuth>
        <BlankLayout />
      </RequireAuth>
    ),
    children: [
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/go-live", element: <GoLive /> },
      { path: "/dashboard/settings", element: <Settings /> },
    ],
  },
  { path: "/register", element: <Navigate to="/login" replace /> },
  { path: "/profile", element: <Navigate to="/" replace /> },
  { path: "*", element: <NotFound /> },
])

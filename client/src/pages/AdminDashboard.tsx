import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUp, FileText, Users, LogOut } from "lucide-react";
import AdminFiles from "./admin/AdminFiles";
import AdminNews from "./admin/AdminNews";
import AdminUsers from "./admin/AdminUsers";

export default function AdminDashboard() {
  const { user, isAuthenticated, logout } = useAuth();
  const [location, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) {
    return null;
  }

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>You do not have admin privileges</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setLocation("/")} className="w-full">
              Go Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentTab = new URLSearchParams(location.split("?")[1]).get("tab") || "files";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-600">Welcome, {user?.name || user?.email}</p>
          </div>
          <Button
            variant="outline"
            onClick={() => logout()}
            className="flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8">
          <Button
            variant={currentTab === "files" ? "default" : "outline"}
            onClick={() => setLocation("/admin?tab=files")}
            className="flex items-center gap-2"
          >
            <FileUp className="w-4 h-4" />
            Files
          </Button>
          <Button
            variant={currentTab === "news" ? "default" : "outline"}
            onClick={() => setLocation("/admin?tab=news")}
            className="flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            News
          </Button>
          <Button
            variant={currentTab === "users" ? "default" : "outline"}
            onClick={() => setLocation("/admin?tab=users")}
            className="flex items-center gap-2"
          >
            <Users className="w-4 h-4" />
            Users
          </Button>
        </div>

        {/* Content */}
        <div>
          {currentTab === "files" && <AdminFiles />}
          {currentTab === "news" && <AdminNews />}
          {currentTab === "users" && <AdminUsers />}
        </div>
      </div>
    </div>
  );
}

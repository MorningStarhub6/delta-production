import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { UserPlus, Shield } from "lucide-react";
import { toast } from "sonner";

export default function AdminUsers() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");

  const { data: users, isLoading, refetch } = trpc.admin.listUsers.useQuery();
  const makeAdminMutation = trpc.admin.makeAdmin.useMutation();

  const handleMakeAdmin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter an email address");
      return;
    }

    try {
      await makeAdminMutation.mutateAsync({ email });
      toast.success(`${email} is now an admin`);
      setEmail("");
      setIsOpen(false);
      refetch();
    } catch (error: any) {
      toast.error(error.message || "Failed to make user admin");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">User Management</h2>
          <p className="text-sm text-gray-600">Manage admin privileges and user roles</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              Make Admin
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Promote User to Admin</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleMakeAdmin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com"
                />
              </div>
              <Button type="submit" className="w-full">
                Promote to Admin
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading users...</div>
      ) : users && users.length > 0 ? (
        <div className="grid gap-4">
          {users.map((user) => (
            <Card key={user.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      {user.name || "Unknown User"}
                      {user.role === "admin" && (
                        <Shield className="w-4 h-4 text-blue-600" />
                      )}
                    </CardTitle>
                    <CardDescription>{user.email}</CardDescription>
                  </div>
                  <div className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    {user.role === "admin" ? "Admin" : "User"}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
                  <p>Last signed in: {new Date(user.lastSignedIn).toLocaleDateString()}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-8 text-center text-gray-600">
            No users found.
          </CardContent>
        </Card>
      )}
    </div>
  );
}

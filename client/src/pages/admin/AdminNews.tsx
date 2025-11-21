import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Trash2, Plus, Edit2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminNews() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
  });

  const { data: newsList, isLoading, refetch } = trpc.news.list.useQuery();
  const createMutation = trpc.news.create.useMutation();
  const updateMutation = trpc.news.update.useMutation();
  const deleteMutation = trpc.news.delete.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.content) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (editingId) {
      await updateMutation.mutateAsync({
        id: editingId,
        title: formData.title,
        content: formData.content,
        excerpt: formData.excerpt,
      });
      toast.success("News updated successfully");
    } else {
      await createMutation.mutateAsync({
        title: formData.title,
        content: formData.content,
        excerpt: formData.excerpt,
      });
      toast.success("News created successfully");
    }

    setFormData({ title: "", content: "", excerpt: "" });
    setEditingId(null);
    setIsOpen(false);
    refetch();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this news?")) {
      await deleteMutation.mutateAsync(id);
      toast.success("News deleted successfully");
      refetch();
    }
  };

  const handleEdit = (newsItem: any) => {
    setEditingId(newsItem.id);
    setFormData({
      title: newsItem.title,
      content: newsItem.content,
      excerpt: newsItem.excerpt || "",
    });
    setIsOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">News Management</h2>
          <p className="text-sm text-gray-600">Create and manage news articles</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingId(null); setFormData({ title: "", content: "", excerpt: "" }); }} className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create News
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit News" : "Create New News"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="News title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Excerpt</label>
                <Input
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Brief summary (optional)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Content</label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Full news content..."
                  rows={8}
                />
              </div>
              <Button type="submit" className="w-full">
                {editingId ? "Update News" : "Create News"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading news...</div>
      ) : newsList && newsList.length > 0 ? (
        <div className="grid gap-4">
          {newsList.map((newsItem) => (
            <Card key={newsItem.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{newsItem.title}</CardTitle>
                    <CardDescription>{newsItem.excerpt}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(newsItem)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(newsItem.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600 space-y-2">
                  <p className="line-clamp-2">{newsItem.content}</p>
                  <p className="text-xs">Published: {new Date(newsItem.createdAt).toLocaleDateString()}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-8 text-center text-gray-600">
            No news articles yet. Click "Create News" to get started.
          </CardContent>
        </Card>
      )}
    </div>
  );
}

import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Trash2, Upload, Edit2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminFiles() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    fileName: "",
    description: "",
    file: null as File | null,
  });

  const { data: files, isLoading, refetch } = trpc.files.list.useQuery();
  const uploadMutation = trpc.files.upload.useMutation();
  const updateMutation = trpc.files.update.useMutation();
  const deleteMutation = trpc.files.delete.useMutation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFormData({ ...formData, file: e.target.files[0] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fileName) {
      toast.error("Please enter a file name");
      return;
    }

    if (editingId) {
      // Update existing file
      await updateMutation.mutateAsync({
        id: editingId,
        description: formData.description,
        fileName: formData.fileName,
      });
      toast.success("File updated successfully");
    } else {
      // Upload new file
      if (!formData.file) {
        toast.error("Please select a file");
        return;
      }

      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = (event.target?.result as string).split(",")[1];
        await uploadMutation.mutateAsync({
          fileName: formData.fileName,
          description: formData.description,
          fileContent: base64,
          mimeType: formData.file!.type,
        });
        toast.success("File uploaded successfully");
      };
      reader.readAsDataURL(formData.file);
    }

    setFormData({ fileName: "", description: "", file: null });
    setEditingId(null);
    setIsOpen(false);
    refetch();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this file?")) {
      await deleteMutation.mutateAsync(id);
      toast.success("File deleted successfully");
      refetch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">File Management</h2>
          <p className="text-sm text-gray-600">Upload and manage downloadable files</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditingId(null); setFormData({ fileName: "", description: "", file: null }); }} className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Upload File
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit File" : "Upload New File"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">File Name</label>
                <Input
                  value={formData.fileName}
                  onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
                  placeholder="e.g., Game Manual v1.0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe what this file contains..."
                  rows={3}
                />
              </div>
              {!editingId && (
                <div>
                  <label className="block text-sm font-medium mb-1">Select File</label>
                  <Input type="file" onChange={handleFileChange} />
                </div>
              )}
              <Button type="submit" className="w-full">
                {editingId ? "Update File" : "Upload File"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading files...</div>
      ) : files && files.length > 0 ? (
        <div className="grid gap-4">
          {files.map((file) => (
            <Card key={file.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{file.fileName}</CardTitle>
                    <CardDescription>{file.description}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditingId(file.id);
                        setFormData({
                          fileName: file.fileName,
                          description: file.description || "",
                          file: null,
                        });
                        setIsOpen(true);
                      }}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(file.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Size: {(file.fileSize || 0) / 1024 / 1024 > 0 ? ((file.fileSize || 0) / 1024 / 1024).toFixed(2) + " MB" : ((file.fileSize || 0) / 1024).toFixed(2) + " KB"}</p>
                  <p>Type: {file.mimeType}</p>
                  <p>Uploaded: {new Date(file.createdAt).toLocaleDateString()}</p>
                  <a href={file.fileUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    Download
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-8 text-center text-gray-600">
            No files uploaded yet. Click "Upload File" to get started.
          </CardContent>
        </Card>
      )}
    </div>
  );
}

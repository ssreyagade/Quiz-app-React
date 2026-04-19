import { useState } from "react";
import {
  Folder,
  Star,
  Share2,
  Link2,
  Tag,
  Plus,
  FileText,
  Image,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function GeneralApp() {
  const [files] = useState([
    { type: "folder", name: "Documents" },
    { type: "folder", name: "Learn more about Cloud" },
    { type: "folder", name: "Photos" },
    { type: "file", name: "EXAMPLE.txt" },
    { type: "image", name: "Screenshot 2026-04-01.png" },
  ]);

  return (
    <div className="h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r p-4 space-y-4">
        <h1 className="text-xl font-bold flex items-center gap-2">
          ☁ Cloud Files
        </h1>
        <nav className="space-y-3 text-sm">
          <div className="flex items-center gap-2 font-medium text-blue-600">
            <Folder size={16} /> All files
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Star size={16} /> Favorites
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Share2 size={16} /> Shared with you
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Link2 size={16} /> Shared by link
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Tag size={16} /> Tags
          </div>
        </nav>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <div className="h-14 bg-white border-b flex items-center justify-between px-4">
          <h2 className="font-semibold">All files</h2>
          <Button className="flex items-center gap-2">
            <Plus size={16} /> New
          </Button>
        </div>

        {/* File list */}
        <div className="p-6 grid gap-3">
          {files.map((f, i) => (
            <Card key={i} className="hover:shadow-md transition">
              <CardContent className="p-4 flex items-center gap-3">
                {f.type === "folder" && <Folder className="text-blue-500" />}
                {f.type === "file" && <FileText className="text-gray-500" />}
                {f.type === "image" && <Image className="text-pink-500" />}
                <span>{f.name}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

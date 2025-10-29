"use client";
import React, { useState } from "react";

import { Folder, FolderOpen, FileCode } from "lucide-react";
import { useGeneratedStore, type FileNode } from "../../Store/useGeneratedStroe";

const FolderExplorer: React.FC = () => {
  const { folderStructure, activeFile, setActiveFile } = useGeneratedStore();
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});

  const toggleFolder = (name: string) =>
    setOpenFolders((prev) => ({ ...prev, [name]: !prev[name] }));

  const renderNode = (node: FileNode) => {
    if (node.type === "folder") {
      const isOpen = openFolders[node.name];
      return (
        <div key={node.name} className="ml-2">
          <div
            onClick={() => toggleFolder(node.name)}
            className="flex items-center cursor-pointer hover:bg-[#1a2027] rounded-md px-2 py-1"
          >
            {isOpen ? <FolderOpen size={16} className="text-yellow-400 mr-2" /> : <Folder size={16} className="text-yellow-500 mr-2" />}
            {node.name}
          </div>
          {isOpen && node.children?.map(renderNode)}
        </div>
      );
    }

    return (
      <div
        key={node.path}
        onClick={() => node.path && setActiveFile(node.path)}
        className={`flex items-center px-2 py-1 rounded-md text-sm cursor-pointer ${
          activeFile === node.path ? "bg-blue-600 text-white" : "text-neutral-400 hover:bg-[#1a2027]"
        }`}
      >
        <FileCode size={14} className="mr-2 text-blue-400" />
        {node.name}
      </div>
    );
  };

  return <div className="p-3 overflow-auto h-full">{folderStructure.map(renderNode)}</div>;
};

export default FolderExplorer;

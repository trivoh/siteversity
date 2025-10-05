"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { FaUpload, FaImage, FaTimes } from "react-icons/fa"
import Image from "next/image"
import toast from "react-hot-toast"

interface ImageUploaderProps {
  currentImage?: string
  onImageUpload: (url: string) => void
}

export function ImageUploader({ currentImage, onImageUpload }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleUpload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB")
      return
    }

    setUploading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Upload failed")
      }

      const data = await response.json()
      onImageUpload(data.url)
      toast.success("Image uploaded successfully!")
    } catch (error) {
      console.error("Upload error:", error)
      toast.error("Failed to upload image")
    } finally {
      setUploading(false)
    }
  }

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUpload(e.dataTransfer.files[0])
    }
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleUpload(e.target.files[0])
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Featured Image</label>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Upload a high-quality image that represents your blog post. Recommended size: 1200x630px
        </p>
      </div>

      {currentImage ? (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative group">
          <div className="relative aspect-video rounded-lg overflow-hidden">
            <Image src={currentImage || "/placeholder.svg"} alt="Featured image" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <button
                onClick={() => onImageUpload("")}
                className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          whileHover={{ scale: 1.02 }}
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
            dragActive
              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
              : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
          }`}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={uploading}
          />

          <div className="space-y-4">
            <motion.div
              animate={{ rotate: uploading ? 360 : 0 }}
              transition={{ duration: 1, repeat: uploading ? Number.POSITIVE_INFINITY : 0 }}
              className="mx-auto w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center"
            >
              {uploading ? (
                <FaUpload className="w-6 h-6 text-blue-600" />
              ) : (
                <FaImage className="w-6 h-6 text-gray-400" />
              )}
            </motion.div>

            <div>
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                {uploading ? "Uploading..." : "Drop your image here"}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">or click to browse files</p>
            </div>

            <div className="text-xs text-gray-400">Supports: JPG, PNG, WebP • Max size: 5MB</div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

'use client'

import * as React from 'react'
import { Upload, X, FileImage } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FileUploadProps {
  accept?: string
  maxSize?: number // in MB
  onFileSelect: (file: File | null) => void
  value?: File | null
  error?: string
}

export function FileUpload({ accept, maxSize = 5, onFileSelect, value, error }: FileUploadProps) {
  const [isDragging, setIsDragging] = React.useState(false)
  const [preview, setPreview] = React.useState<string | null>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (value && value.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(value)
    } else {
      setPreview(null)
    }
  }, [value])

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFile = (file: File) => {
    if (maxSize && file.size > maxSize * 1024 * 1024) {
      alert(`File size must be less than ${maxSize}MB`)
      return
    }
    onFileSelect(file)
  }

  const handleRemove = () => {
    onFileSelect(null)
    setPreview(null)
    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  if (value) {
    return (
      <div className="flex items-center gap-4 rounded-md border border-gray-200 bg-gray-50 p-4">
        {preview ? (
          <img src={preview} alt="Preview" className="h-16 w-16 rounded object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded bg-gray-200">
            <FileImage className="h-8 w-8 text-gray-400" />
          </div>
        )}
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900">{value.name}</p>
          <p className="text-xs text-gray-500">{(value.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
        <button
          type="button"
          onClick={handleRemove}
          className="rounded-full p-1 hover:bg-gray-200"
          aria-label="Remove file"
        >
          <X className="h-5 w-5 text-gray-500" />
        </button>
      </div>
    )
  }

  return (
    <div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'cursor-pointer rounded-md border-2 border-dashed p-12 text-center transition-all',
          isDragging
            ? 'border-primary-600 bg-primary-50'
            : error
              ? 'border-error-300 bg-error-50'
              : 'border-gray-300 bg-gray-50 hover:border-primary-500 hover:bg-primary-50'
        )}
      >
        <Upload className="mx-auto h-12 w-12 text-gray-400" />
        <p className="mt-4 text-base text-gray-700">
          <span className="font-semibold text-primary-600">Click to upload</span> or drag and drop
        </p>
        <p className="mt-1 text-sm text-gray-500">
          {accept || 'JPG, PNG, or SVG'} up to {maxSize}MB
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  )
}



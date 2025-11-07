import { FileText, Upload } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';


interface ScrapingConfig {
  url: string;
  entryName: string;
  scriptName: string;
  scriptDescription: string;
  scriptFileContent: string;
  targetScriptFile: File | null;
  schedule: string;
}

const defaultValues: ScrapingConfig = {
  url: "",
  entryName: "",
  scriptName: "",
  scriptDescription: "",
  scriptFileContent: "",
  targetScriptFile: null,
  schedule: ""
};

export default function NewScriptPage({ onFormChange }: { onFormChange?: (data: any) => void }) {
  const [dragActive, setDragActive] = useState(false);

  const {
    control,
    setValue,
    formState: { errors }
  } = useForm<ScrapingConfig>({
    defaultValues,
    mode: 'onChange'
  });

  const watchedAll = useWatch({ control });

  useEffect(() => {
    if (!onFormChange) return;
    try {
      const safe = {
        ...watchedAll,
        // replace file with minimal info to avoid circular/large objects
        targetScriptFile: watchedAll?.targetScriptFile ? { name: watchedAll.targetScriptFile.name } : null
      };
      onFormChange(safe);
    } catch (e) {
      // ignore serialization issues
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify({
    url: watchedAll?.url,
    entryName: watchedAll?.entryName,
    scriptName: watchedAll?.scriptName,
    scriptDescription: watchedAll?.scriptDescription,
    scriptFileContent: watchedAll?.scriptFileContent,
    targetScriptFileName: watchedAll?.targetScriptFile?.name,
    schedule: watchedAll?.schedule
  })]);

  // Convert file to base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const base64 = reader.result.split(',')[1];
          if (base64) {
            resolve(base64);
          } else {
            reject(new Error('Failed to extract base64 content'));
          }
        } else {
          reject(new Error('FileReader result is not a string'));
        }
      };
      reader.onerror = error => reject(error);
    });
  };

  // Handle file upload
  const handleFileUpload = async (file: File) => {
    const isPythonFile = file.name.endsWith('.py');
    const isZipFile = file.name.endsWith('.zip');
    
    if (file && (isPythonFile || isZipFile)) {
      setValue('targetScriptFile', file);
      
      try {
        const base64Content = await fileToBase64(file);
        setValue('scriptFileContent', base64Content);
        
        // Don't auto-set script name anymore since it's manually entered
        // User will need to provide their own script name
      } catch (error) {
        console.error('Error converting file to base64:', error);
        alert('Error processing the file. Please try again.');
      }
    } else {
      alert('Please upload a Python (.py) or ZIP (.zip) file');
    }
  };

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };



  return (
    <div className="space-y-6">


      {/* URL Section */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Target URL *
        </label>
        <Controller
          name="url"
          control={control}
          rules={{ 
            required: 'URL is required',
            validate: (value) => {
              if (!isValidUrl(value)) return 'Please enter a valid URL';
              return true;
            }
          }}
          render={({ field }) => (
            <input
              {...field}
              type="text"
              placeholder="Enter target URL..."
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent ${
                errors.url
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
          )}
        />
        {errors.url && (
          <p className="text-sm text-red-600 mt-1">{errors.url.message}</p>
        )}
      </div>

      {/* Entry Name Field */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Entry Name *
        </label>
        <Controller
          name="entryName"
          control={control}
          rules={{ required: 'Entry name is required' }}
          render={({ field }) => (
            <input
              {...field}
              type="text"
              placeholder="Enter a name for this script entry..."
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent ${
                errors.entryName
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
          )}
        />
        {errors.entryName && (
          <p className="text-sm text-red-600 mt-1">{errors.entryName.message}</p>
        )}
      </div>

      {/* Script Name Field */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Script Name *
        </label>
        <Controller
          name="scriptName"
          control={control}
          rules={{ required: 'Script name is required' }}
          render={({ field }) => (
            <input
              {...field}
              type="text"
              placeholder="Enter a unique name for your script..."
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent ${
                errors.scriptName
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
          )}
        />
        {errors.scriptName && (
          <p className="text-sm text-red-600 mt-1">{errors.scriptName.message}</p>
        )}
      </div>

      {/* Script Description Field */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Script Description *
        </label>
        <Controller
          name="scriptDescription"
          control={control}
          rules={{ required: 'Script description is required' }}
          render={({ field }) => (
            <textarea
              {...field}
              rows={3}
              placeholder="Describe what this script does and its purpose..."
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent resize-none ${
                errors.scriptDescription
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
          )}
        />
        {errors.scriptDescription && (
          <p className="text-sm text-red-600 mt-1">{errors.scriptDescription.message}</p>
        )}
      </div>





      {/* File Upload Drop Zone */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Python Script File *
        </label>
        <Controller
          name="targetScriptFile"
          control={control}
          rules={{ required: 'Python script file is required' }}
          render={({ field: { onChange, value } }) => (
            <div
              className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive 
                  ? 'border-blue-400 bg-blue-50' 
                  : value
                    ? 'border-green-400 bg-green-50'
                    : errors.targetScriptFile
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                accept=".py,.zip"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onChange(file);
                    handleFileUpload(file);
                  }
                }}
              />
              
              {value ? (
                <div className="flex flex-col items-center gap-3">
                  <FileText className="w-12 h-12 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-green-800">File selected:</p>
                    <p className="text-lg font-medium text-green-900">{value.name}</p>
                    <p className="text-xs text-green-600 mt-1">
                      {(value.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <p className="text-xs text-green-600">Click or drag to replace</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <Upload className={`w-12 h-12 ${dragActive ? 'text-blue-600' : 'text-gray-400'}`} />
                  <div>
                    <p className={`text-lg font-medium ${dragActive ? 'text-blue-900' : 'text-gray-700'}`}>
                      {dragActive ? 'Drop your file here' : 'Upload Python Script or ZIP'}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Drag and drop your .py or .zip file here, or click to browse
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        />
        {errors.targetScriptFile && (
          <p className="text-sm text-red-600 mt-2">{errors.targetScriptFile.message}</p>
        )}
      </div>

    </div>
  );
}
import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import {
  UseFormReturn,
  FieldValues,
  Path,
  useWatch,
} from "react-hook-form";
import { Upload, Trash2, FileText } from "lucide-react-native";
import { cn } from "@/lib/utils";

function getDocumentPicker() {
  try {
    return require("expo-document-picker");
  } catch {
    return null;
  }
}

type FileUploadFieldProps<T extends FieldValues> = {
  form: UseFormReturn<T>;
  name: Path<T>;

  label?: string | React.ReactNode;
  required?: boolean;

  multiple?: boolean;

  disabled?: boolean;

  maxSizeMB?: number;

  placeholder?: string;

  accept?: string;

  labelClassName?: string;

  className?: string;
};

type DisplayFile = {
  uri?: string;
  name: string;
  size?: number;
  mimeType?: string;
  original: unknown;
};

const getFileNameFromUri = (uri: string) => {
  const fileName = uri.split("/").pop();

  return fileName || "Selected file";
};

const isImageFile = (file: DisplayFile, accept?: string) => {
  return (
    (!!file.uri && accept?.startsWith("image/")) ||
    file.mimeType?.startsWith("image/") ||
    /\.(avif|gif|heic|heif|jpe?g|png|webp)$/i.test(file.uri || file.name)
  );
};

const normalizeFile = (file: unknown): DisplayFile | null => {
  if (!file) return null;

  if (typeof file === "string") {
    return {
      uri: file,
      name: getFileNameFromUri(file),
      original: file,
    };
  }

  if (typeof file === "object") {
    const fileValue = file as {
      uri?: string;
      name?: string;
      fileName?: string;
      size?: number;
      fileSize?: number;
      mimeType?: string;
      type?: string;
    };

    return {
      uri: fileValue.uri,
      name:
        fileValue.name ||
        fileValue.fileName ||
        (fileValue.uri ? getFileNameFromUri(fileValue.uri) : "Selected file"),
      size: fileValue.size || fileValue.fileSize,
      mimeType: fileValue.mimeType || fileValue.type,
      original: file,
    };
  }

  return {
    name: "Selected file",
    original: file,
  };
};

export default function FileUploadField<T extends FieldValues>({
  form,
  name,
  label = "Upload File",
  required,
  multiple = false,
  disabled,
  maxSizeMB = 20,
  placeholder = "Select file",
  accept,
  className,
  labelClassName,
}: FileUploadFieldProps<T>) {
  const currentValue = useWatch({
    control: form.control,
    name,
  });

  const validateFile = (file: any) => {
    const maxBytes = maxSizeMB * 1024 * 1024;

    if (file.size && file.size > maxBytes) {
      form.setError(name, {
        type: "manual",
        message: `Maximum allowed file size is ${maxSizeMB} MB`,
      });

      return false;
    }

    return true;
  };

  const pickFile = async () => {
    const DocumentPicker = getDocumentPicker();

    if (!DocumentPicker) {
      form.setError(name, {
        type: "manual",
        message: "Document picker is unavailable in this app build.",
      });
      return;
    }

    const result = await DocumentPicker.getDocumentAsync({
      multiple,
      type: accept,
      copyToCacheDirectory: true,
    });

    if (result.canceled || !result.assets?.length) return;

    const selectedFiles = result.assets;

    if (multiple) {
      const value = form.getValues(name);
      const existing = Array.isArray(value) ? value : value ? [value] : [];

      const validFiles = selectedFiles.filter(validateFile);

      form.setValue(
        name,
        [...existing, ...validFiles] as any,
        {
          shouldDirty: true,
          shouldValidate: true,
          shouldTouch: true,
        }
      );
    } else {
      const file = selectedFiles[0];

      if (!validateFile(file)) return;

      form.setValue(name, file as any, {
        shouldDirty: true,
        shouldValidate: true,
        shouldTouch: true,
      });
    }
  };

  const removeFile = (index?: number) => {
    if (multiple) {
      const files = [
        ...((form.getValues(name) as any[]) || []),
      ];

      files.splice(index!, 1);

      form.setValue(name, files as any, {
        shouldDirty: true,
        shouldValidate: true,
        shouldTouch: true,
      });
    } else {
      form.setValue(name, null as any, {
        shouldDirty: true,
        shouldValidate: true,
        shouldTouch: true,
      });
    }
  };

  const currentFiles = Array.isArray(currentValue)
    ? currentValue
    : currentValue
      ? [currentValue]
      : [];

  const files = (multiple ? currentFiles : currentValue ? [currentValue] : [])
    .map(normalizeFile)
    .filter(Boolean) as DisplayFile[];
  const firstFile = files[0];

  const fieldError = name
    .split(".")
    .reduce(
      (obj: any, key) => obj?.[key],
      form.formState.errors
    );

  return (
    <View className={cn("gap-2", className)}>
      <Text
        className={cn(
          "text-sm font-medium",
          labelClassName
        )}
      >
        {label}
        {required && (
          <Text className="text-red-500"> *</Text>
        )}
      </Text>

      <TouchableOpacity
        disabled={disabled}
        onPress={pickFile}
        className="min-h-[120px] overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50"
      >
        {firstFile && isImageFile(firstFile, accept) && firstFile.uri ? (
          <View className="relative h-[160px] w-full">
            <Image
              source={{ uri: firstFile.uri }}
              className="h-full w-full"
              resizeMode="cover"
            />

            <View className="absolute bottom-0 left-0 right-0 bg-black/45 px-3 py-2">
              <Text
                numberOfLines={1}
                className="text-sm font-medium text-white"
              >
                {firstFile.name}
              </Text>

              <Text className="text-xs text-white/80">
                Tap to change image
              </Text>
            </View>
          </View>
        ) : (
          <View className="min-h-[120px] items-center justify-center px-4">
            <Upload size={24} color="#64748B" />

            <Text className="mt-2 text-sm font-medium">
              {placeholder}
            </Text>

            <Text className="text-xs text-slate-500">
              Max Size: {maxSizeMB} MB
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {(multiple ? files : files.slice(1)).map((file, index) => {
        const isImage = isImageFile(file, accept);

        return (
          <View
            key={`${file.uri || file.name}-${index}`}
            className="flex-row items-center justify-between rounded-xl border bg-white p-3"
          >
            <View className="flex-row items-center gap-3">
              {isImage && file.uri ? (
                <Image
                  source={{ uri: file.uri }}
                  className="h-12 w-12 rounded-lg"
                />
              ) : (
                <View className="h-12 w-12 items-center justify-center rounded-lg bg-slate-100">
                  <FileText size={20} />
                </View>
              )}

              <View>
                <Text
                  numberOfLines={1}
                  className="max-w-[180px] font-medium"
                >
                  {file.name}
                </Text>

                <Text className="text-xs text-slate-500">
                  {file.size
                    ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                    : typeof file.original === "string"
                      ? "Existing image"
                      : "Selected file"}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => removeFile(index)}
            >
              <Trash2
                size={18}
                color="#EF4444"
              />
            </TouchableOpacity>
          </View>
        );
      })}

      {fieldError?.message && (
        <Text className="text-sm text-red-500">
          {String(fieldError.message)}
        </Text>
      )}
    </View>
  );
}

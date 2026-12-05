"use client";

import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react-native";
import React from "react";
import { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";
import BulletPointsField from "./form-fields/BulletPointsField";
import { DateField, DateRangeField } from "./form-fields/DateField";
import { InputField } from "./form-fields/InputField";
import { SearchableSelectField } from "./form-fields/SelectFields";
import { SwitchField } from "./form-fields/SwitchField";
// import MapLocationField from "./form-fields/MapFormField";
// import type { LocationFieldMapping } from "./form-fields/MapFormField";
import { TextAreaField } from "./form-fields/TextAreaField";
import { TimeField } from "./form-fields/TimeField";

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "img"
  | "bulletPoints"
  | "icon"
  | "switch"
  | "date"
  | "date-rang"
  | "time"
  | "location"
  | "custom"
  | "select"
  | "password"
  | "checkbox"
  | "file"
  | "phone"
  | "search-dropdown"
  | "email";

export type FormField<T extends FieldValues = FieldValues> = {
  title: string | React.ReactNode;
  name: string;
  secondaryName?: string;
  type: FieldType;
  accept?: string;
  placeholder?: string;
  fieldClassName?: string;
  icon?: React.ReactNode;
  required?: boolean;
  className?: string;
  description?: string;
  readonly?: boolean;
  //   component?: React.ComponentType
  render?: () => React.ReactNode;
  options?: {
    label: string;
    value: string;
  }[];

  multiple?: boolean;
  floatingLabel?: string;
  maxSizeMB?: number;
  disabled?: boolean;

  labelClassName?: string;
  // locationFieldMapping?: LocationFieldMapping<T>;

  //   variant?: "default" | "settings"
};

export type FormSection<T extends FieldValues = FieldValues> = {
  name: string;
  sectionName: string;
  heading: string;
  headingClassName?: string;
  headerContainerClassName?: string;
  headerTDClassName?: string;
  globalLabelClassName?: string;

  subHeading?: string;
  subHeadingClassName?: string;

  icon?: LucideIcon;
  fields: FormField<T>[];
  topRightElement?: FormField<T>;
  className?: string;
  children?: FormSection<T>[];
  // locationFieldMapping?: LocationFieldMapping<T>;
};

export type FormSectionList<T extends FieldValues = FieldValues> =
  FormSection<T>[];

type Props<T extends FieldValues> = {
  form: UseFormReturn<T>;
  formFields: FormSectionList<T>;
  handleSubmit: (data: T) => void;
  handleBackButtonAction?: () => void;

  handleError?: (errors: any) => void;
  ButtonLabel?: string;
  cancelLabel?: string;
  showCancelLabel?: boolean;
  showCancelButton?: boolean;
  isLoading?: boolean;
  className?: string;
  containerClassName?: string;
  submitContainerClassName?: string;
  submitButtonClassName?: string;
  cancelButtonClassName?: string;

  headerClassName?: string;
  children?: React.ReactNode;
  showBackButton?: boolean;
  backButtonLabel?: string;
  backButtonClassName?: string;
  childrenClassName?: string;
  formFieldsContainerClassName?: string;
  customButton?: React.ReactNode;
  skipValidation?: boolean; // ✅ NEW
  showMainSubmit?: boolean;
};

{
  /* WARNING : THIS COMPONENT IS COMMON - USED MORE PAGES FOR HANDLE FORMS -
      DON'T UPDATE THIS ONE WITHOUT NECESSARY UPDATES */
}

{
  /*=========================================================*/
}
{
  /* WARNING : STUDY THIS CODE BEFORE UPDATES ANYTHING */
}
{
  /*=========================================================*/
}

const CommonForm = <T extends FieldValues>({
  form,
  formFields,
  handleSubmit,
  handleError,
  ButtonLabel = "Submit",
  cancelLabel = "Discard",
  showCancelButton = true,
  isLoading = false,
  className,
  containerClassName,
  submitContainerClassName,
  submitButtonClassName,
  cancelButtonClassName,
  showCancelLabel = true,
  children,
  handleBackButtonAction,
  showBackButton,
  backButtonLabel,
  backButtonClassName,
  childrenClassName,
  formFieldsContainerClassName,
  customButton,
  skipValidation,
  showMainSubmit = true,
}: Props<T>) => {
  const renderField = (field: FormField<T>, section: FormSection<T>) => {
    switch (field.type) {
      // case "textarea":
      //   return (
      //     <TextAreaField
      //       control={form.control}
      //       name={field.name as Path<T>}
      //       label={field.title}
      //       placeholder={field.placeholder}
      //       required={field.required}
      //       readonly={field.readonly}
      //       labelClassName={cn(
      //         field.labelClassName,
      //         section.globalLabelClassName
      //       )}
      //     />
      //   )

      case "number":
        return (
          <InputField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            placeholder={field.placeholder}
            required={field.required}
            floatingLabel={field.floatingLabel}
            type="number"
            readonly={field.readonly}
            className={cn("", field.fieldClassName)}
            icon={field.icon}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );

      case "password":
        return (
          <InputField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            placeholder={field.placeholder}
            floatingLabel={field.floatingLabel}
            required={field.required}
            readonly={field.readonly}
            className={cn("", field.fieldClassName)}
            icon={field.icon}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
            type="password"
          />
        );
      case "checkbox":
        return (
          <SwitchField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            disabled={field.disabled}
            readonly={field.readonly}
            // placeholder={field.placeholder}
            required={field.required}
            formItemClassName="flex-row text-primary text-sm"
            formLabelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
            // variant="checkbox"
          />
        );

      case "time":
        return (
          <TimeField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            placeholder={field.placeholder}
            required={field.required}
            disabled={field.readonly}
            className={cn("", field.fieldClassName)}
            icon={field.icon}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );
      case "email":
        return (
          <InputField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            floatingLabel={field.floatingLabel}
            placeholder={field.placeholder}
            required={field.required}
            readonly={field.readonly}
            type="email"
            className={cn("", field.fieldClassName)}
            icon={field.icon}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );

      case "textarea":
        return (
          <TextAreaField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            floatingLabel={field.floatingLabel}
            placeholder={field.placeholder}
            required={field.required}
            readonly={field.readonly}
            className={cn("", field.fieldClassName)}
            icon={field.icon}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );

      case "bulletPoints":
        return (
          <BulletPointsField
            form={form}
            name={field.name as Path<T>}
            label={field.title}
            placeholder={field.placeholder || `Enter ${field.title}`}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );

      case "switch":
        return (
          <SwitchField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            // placeholder={field.placeholder}
            required={field.required}
            formItemClassName="flex-row text-primary text-sm"
            formLabelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
            // type="number"
          />
        );

      case "date":
        return (
          <DateField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            placeholder={field.placeholder}
            required={field.required}
            disabled={field.readonly}
            icon={field.icon}
            inputClassName={cn("", field.fieldClassName)}
            fieldLabelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );

      case "date-rang":
        // const { DateRangeField } = require("./form-fields/DateField");

        return (
          <DateRangeField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            required={field.required}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );

      // case "location":
      //   return (
      //     <MapLocationField
      //       control={form.control}
      //       name={field.name as Path<T>}
      //       label={field.title}
      //       required={field.required}
      //       disabled={field.disabled}
      //       labelClassName={cn(
      //         field.labelClassName,
      //         section.globalLabelClassName,
      //       )}
      //       setValue={form.setValue}
      //       locationFieldMapping={field.locationFieldMapping}
      //     />
      //   );

      case "file":
        const FileUploadField =
          require("./form-fields/FileUploadField").default;

        return (
          <FileUploadField
            form={form}
            name={field.name as Path<T>}
            label={field.title}
            required={field.required}
            multiple={field.multiple}
            disabled={field.disabled}
            maxSizeMB={field.maxSizeMB}
            placeholder={field.placeholder}
            accept={field.accept}
            className={field.fieldClassName}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );
      case "search-dropdown":
        return (
          <SearchableSelectField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            placeholder={field.placeholder}
            required={field.required}
            options={field.options ?? []}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );
      case "select":
        const {
          CustomSelectField,
          MultipleSelectField,
        } = require("./form-fields/SelectFields");

        return field.multiple ? (
          <MultipleSelectField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            placeholder={field.placeholder}
            required={field.required}
            options={field.options ?? []}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        ) : (
          <CustomSelectField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            placeholder={field.placeholder}
            required={field.required}
            options={field.options ?? []}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );

      case "custom":
        return field.render ? field.render() : null;

      case "text":
      default:
        return (
          <InputField
            control={form.control}
            name={field.name as Path<T>}
            label={field.title}
            floatingLabel={field.floatingLabel}
            readonly={field.readonly}
            placeholder={field.placeholder}
            required={field.required}
            className={cn("", field.fieldClassName)}
            icon={field.icon}
            labelClassName={cn(
              field.labelClassName,
              section.globalLabelClassName,
            )}
          />
        );
    }
  };

  return (
    <>
      {/*=========================================================*/}
      {/* WARNING : STUDY THIS CODE BEFORE UPDATES ANYTHING */}
      {/*=========================================================*/}
      <View className={cn("flex min-h-full flex-col", containerClassName)}>
        <View className={cn("flex-1 gap-6", formFieldsContainerClassName)}>
          {formFields.map((section, index) => {
            const SectionIcon = section.icon;

            return (
              <View
                key={`${section.name}-${index}`}
                className={cn("rounded-xl p-6", className)}
              >
                <View
                  className={cn(
                    "flex-row justify-between",
                    section.headerContainerClassName,
                  )}
                >
                  <View
                    className={cn("mb-6 flex-1", section.headerTDClassName)}
                  >
                    <View className="flex-row items-center gap-2">
                      {SectionIcon && <SectionIcon size={18} />}

                      {section.heading && (
                        <Text
                          className={cn(
                            "text-lg font-semibold text-slate-900",
                            section.headingClassName,
                          )}
                        >
                          {section.heading}
                        </Text>
                      )}
                    </View>

                    {section.subHeading && (
                      <Text
                        className={cn(
                          "mt-1 text-sm text-slate-500",
                          section.subHeadingClassName,
                        )}
                      >
                        {section.subHeading}
                      </Text>
                    )}
                  </View>

                  {section.topRightElement && (
                    <View>{renderField(section.topRightElement, section)}</View>
                  )}
                </View>

                <View className={cn("gap-5", section.className)}>
                  {section.fields.map((field) => (
                    <View key={field.name} className={cn("", field.className)}>
                      {renderField(field, section)}
                    </View>
                  ))}
                </View>
              </View>
            );
          })}

          <View
            className={cn(
              "flex-row justify-end gap-3",
              submitContainerClassName,
            )}
          >
            {showBackButton && (
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => {
                  handleBackButtonAction?.();
                }}
                className={cn(
                  "h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-4",
                  isLoading && "opacity-50",
                  backButtonClassName,
                )}
              >
                <Text className="font-medium text-slate-700">
                  {backButtonLabel}
                </Text>
              </TouchableOpacity>
            )}

            {showCancelButton && (
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => {
                  form.reset();
                }}
                className={cn(
                  "h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-4",
                  isLoading && "opacity-50",
                  cancelButtonClassName,
                )}
              >
                <Text className="font-medium text-slate-700">
                  {cancelLabel}
                </Text>
              </TouchableOpacity>
            )}

            {customButton}
            {/* === MAIN SUBMIT BUTTON ==== */}
            {showMainSubmit && (
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => {
                  if (skipValidation) {
                    handleSubmit(form.getValues() as T);
                    return;
                  }

                  void form.handleSubmit(handleSubmit, handleError)();
                }}
                className={cn(
                  "h-12 items-center justify-center rounded-xl bg-blue-600 px-4",
                  isLoading && "opacity-50",
                  submitButtonClassName,
                )}
              >
                <Text className="font-semibold text-white">{ButtonLabel}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {children && (
          <View className={cn("pt-6", childrenClassName)}>{children}</View>
        )}
      </View>
    </>
  );
};

export default CommonForm;

{
  /*=========================================================*/
}
{
  /* WARNING : STUDY THIS CODE BEFORE UPDATES ANYTHING */
}
{
  /*=========================================================*/
}

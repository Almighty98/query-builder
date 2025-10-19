"use client";

import React from "react";
import { ConditionType } from "./types";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";

interface ConditionProps {
  condition: ConditionType;
  fields: Record<string, string[]>;
  operators: string[];
  onChange: (updated: ConditionType) => void;
  onRemove: () => void;
}

const Condition: React.FC<ConditionProps> = ({
  condition,
  fields,
  operators,
  onChange,
  onRemove,
}) => {
  const fieldOptions = Object.keys(fields);
  const valueOptions = condition.field ? fields[condition.field] : [];

  return (
    <div className="flex flex-wrap items-center gap-3 mb-2 p-3 border rounded-md bg-white shadow-sm">
      <Select
        value={condition.field}
        onValueChange={(val) =>
          onChange({ ...condition, field: val, value: "" })
        }
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Select field" />
        </SelectTrigger>
        <SelectContent>
          {fieldOptions.map((f) => (
            <SelectItem key={f} value={f}>
              {f}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={condition.operator}
        onValueChange={(val) => onChange({ ...condition, operator: val })}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Select operator" />
        </SelectTrigger>
        <SelectContent>
          {operators.map((op) => (
            <SelectItem key={op} value={op}>
              {op}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={condition.value}
        onValueChange={(val) => onChange({ ...condition, value: val })}
        disabled={!condition.field}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Select value" />
        </SelectTrigger>
        <SelectContent>
          {valueOptions.map((v) => (
            <SelectItem key={v} value={v}>
              {v}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        variant="destructive"
        size="icon"
        onClick={onRemove}
        title="Remove condition"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default Condition;

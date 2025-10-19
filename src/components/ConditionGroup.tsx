"use client";

import React from "react";
import { ConditionGroupType, ConditionType } from "./types";
import Condition from "./Condition";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { PlusCircle, FolderMinus } from "lucide-react";

interface Props {
  group: ConditionGroupType;
  fields: Record<string, string[]>;
  operators: string[];
  onChange: (updated: ConditionGroupType) => void;
  onRemove?: () => void;
}

const ConditionGroup: React.FC<Props> = ({
  group,
  fields,
  operators,
  onChange,
  onRemove,
}) => {
  const updateCondition = (
    index: number,
    updated: ConditionType | ConditionGroupType
  ) => {
    const newConditions = [...group.conditions];
    newConditions[index] = updated;
    onChange({ ...group, conditions: newConditions });
  };

  const addCondition = () => {
    onChange({
      ...group,
      conditions: [...group.conditions, { field: "", operator: "", value: "" }],
    });
  };

  const removeCondition = (index: number) => {
    onChange({
      ...group,
      conditions: group.conditions.filter((_, i) => i !== index),
    });
  };

  const addGroup = () => {
    onChange({
      ...group,
      conditions: [
        ...group.conditions,
        { logic: "AND", conditions: [{ field: "", operator: "", value: "" }] },
      ],
    });
  };

  return (
    <Card className="p-4 mb-4 shadow-md bg-gray-50 border border-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-medium">Logic:</span>
        <Select
          value={group.logic}
          onValueChange={(val) =>
            onChange({ ...group, logic: val as "AND" | "OR" })
          }
        >
          <SelectTrigger className="w-24">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="AND">AND</SelectItem>
            <SelectItem value="OR">OR</SelectItem>
          </SelectContent>
        </Select>

        {onRemove && (
          <Button
            variant="destructive"
            size="sm"
            className="ml-auto"
            onClick={onRemove}
          >
            <FolderMinus className="h-4 w-4 mr-1" /> Remove Group
          </Button>
        )}
      </div>

      {group.conditions.map((cond, i) =>
        "conditions" in cond ? (
          <ConditionGroup
            key={i}
            group={cond}
            fields={fields}
            operators={operators}
            onChange={(updated) => updateCondition(i, updated)}
            onRemove={() => removeCondition(i)}
          />
        ) : (
          <Condition
            key={i}
            condition={cond}
            fields={fields}
            operators={operators}
            onChange={(updated) => updateCondition(i, updated)}
            onRemove={() => removeCondition(i)}
          />
        )
      )}

      <div className="flex gap-3 mt-4">
        <Button onClick={addCondition} variant="outline">
          <PlusCircle className="h-4 w-4 mr-1" /> Add Condition
        </Button>
        <Button onClick={addGroup} variant="outline">
          <PlusCircle className="h-4 w-4 mr-1" /> Add Group
        </Button>
      </div>
    </Card>
  );
};

export default ConditionGroup;

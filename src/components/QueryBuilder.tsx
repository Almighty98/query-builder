"use client";

import React, { useState } from "react";
import ConditionGroup from "./ConditionGroup";
import { ConditionGroupType } from "./types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const QueryBuilder: React.FC = () => {
  const fields: Record<string, string[]> = {
    Status: ["Open", "In Progress", "Closed"],
    Priority: ["Low", "Medium", "High"],
    "Assigned To": ["User A", "User B", "User C"],
    Category: ["Bug", "Feature", "Task"],
  };

  const operators = ["equals", "not equals", "contains", "does not contain"];

  const [query, setQuery] = useState<ConditionGroupType>({
    logic: "AND",
    conditions: [{ field: "", operator: "", value: "" }],
  });

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Query Builder</h1>

      <ConditionGroup
        group={query}
        fields={fields}
        operators={operators}
        onChange={setQuery}
      />

      <Button
        onClick={() => console.log(query)}
        className="bg-indigo-600 text-white hover:bg-indigo-700"
      >
        Console Log Query
      </Button>

      <Card className="p-4 bg-white border border-gray-200 shadow-sm mt-4">
        <h3 className="font-semibold mb-2">Query Output (JSON)</h3>
        <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">
          {JSON.stringify(query, null, 2)}
        </pre>
      </Card>
    </div>
  );
};

export default QueryBuilder;

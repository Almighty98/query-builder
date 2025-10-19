export interface ConditionType {
  field: string;
  operator: string;
  value: string;
}

export interface ConditionGroupType {
  logic: "AND" | "OR";
  conditions: (ConditionType | ConditionGroupType)[];
}

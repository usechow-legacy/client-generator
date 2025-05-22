export type Field = {
    physical_name: string;
    field_type: FieldType;
};

export enum FieldType {
    TEXT = 0,
    RICH_TEXT = 1,
    EMAIL = 2,
    HIDDEN_TEXT = 3,
    NUMBER = 4,
    DATE = 5,
    MEDIA = 6,
    RELATION = 7,
    DECIMAL_NUMBER = 8,
    BOOLEAN = 9,
    UUID = 10,
}

export const detailedFieldTypes = [
    {
      id: 0,
      physicalName: "TEXT",
      logicalName: "Testo",
      jsVarType: "string"
    },
    {
      id: 1,
      physicalName: "JSONB",
      logicalName: "Testo formattato",
      jsVarType: "string"
    },
    {
      id: 2,
      physicalName: "VARCHAR(255)",
      logicalName: "Email",
      jsVarType: "string"
    },
    {
      id: 3,
      physicalName: "TEXT",
      logicalName: "Testo Nascosto",
      jsVarType: "string"
    },
    {
      id: 4,
      physicalName: "INTEGER",
      logicalName: "Numero Intero",
      jsVarType: "number"
    },
    {
      id: 5,
      physicalName: "DATE",
      logicalName: "Data",
      jsVarType: "string"
    },
    {
      id: 6,
      physicalName: "INTEGER[]",
      logicalName: "Media",
      jsVarType: "object"
    },
    {
      id: 7,
      physicalName: "INTEGER",
      logicalName: "Relazione",
      jsVarType: "object"
    },
    {
      id: 8,
      physicalName: "DECIMAL(128, 64)",
      logicalName: "Numero Decimale",
      jsVarType: "number"
    },
    {
      id: 9,
      physicalName: "BOOLEAN",
      logicalName: "Booleano",
      jsVarType: "boolean"
    },
    {
      id: 10,
      physicalName: "TEXT",
      logicalName: "UUID",
      jsVarType: "string"
    }
  ];
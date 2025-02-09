import fs from 'fs';

import { FieldType } from "./types";


const input = {
  physicalName: "test_model",
  fields: [
    {
      id: 1,
      logicalName: "Text",
      physicalName: "text_field",
      fieldType: FieldType.TEXT,
      required: false,
    },
    {
      id: 2,
      logicalName: "Number",
      physicalName: "number_field",
      fieldType: FieldType.NUMBER,
      required: false,
    },
    {
      id: 3,
      logicalName: "Boolean",
      physicalName: "boolean_field",
      fieldType: FieldType.BOOLEAN,
      required: false,
    }

  ]
}

type Field = typeof input.fields[0]


// Generare uno schema valibot
function inferZodType(field: Field): string {
  // if (Array.isArray(value)) {
  //      const sampleItem = value[0];
  //      return `z.array(${inferZodType(sampleItem)})`;
  //  }

  switch (field.fieldType) {
    case FieldType.TEXT:
      return `${field.physicalName}: v.string()`;
    case FieldType.NUMBER:
      return `${field.physicalName}: v.number()`;
    case FieldType.BOOLEAN:
      return `${field.physicalName}: v.boolen()`;
  }

  return 'z.any()';
}

const mappings = input.fields.map(field => inferZodType(field)).join(",")

const schema = `export const schema = v.object({ ${mappings} })`
console.log(schema)
fs.writeFileSync('schema/fields.js', schema);



// Generare un tipo
// Generare il baseModel associato al tipo
// Scrivere sul file



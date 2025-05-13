import { FieldType } from "./types";
import { generateType, Model } from './type-generator';
import { writeToFile } from "./utils/file-writer";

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
writeToFile('schema/fields.js', schema);


// Modello di esempio
const model: Model = {
  physical_name: "authors",
  fields: [
    {
      physical_name: "name",
      field_type: 0
    },
    {
      physical_name: "surname",
      field_type: 0
    },
    {
      physical_name: "email",
      field_type: 2
    },
    {
      physical_name: "published_articles",
      field_type: 4
    },
    {
      physical_name: "dob",
      field_type: 5
    },
  ] 
};

// Generare un tipo
// Generare il baseModel associato al tipo
// Scrivere sul file

const type = generateType(model);
writeToFile(`./generated/types/${model.physical_name}.ts`, type);
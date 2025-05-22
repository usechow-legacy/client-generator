import { FieldType, Model } from "./types/index";
import { generateType } from './type-generator';
import { writeToFile } from "./utils/file-writer";
import { config } from "./config";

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
writeToFile('generated/schema/fields.js', schema);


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


class Persona {
  nome: string;
  cognome: string;

  constructor(nome: string, cognome: string) {
    this.nome = nome;
    this.cognome = cognome;
  }

  saluta(): void {
    console.log(`Ciao, mi chiamo ${this.nome} ${this.cognome}.`);
  }
}

// Esempio di utilizzo
const persona = new Persona("Mario", "Rossi");
persona.saluta(); // Output: Ciao, mi chiamo Mario Rossi.



const project = 'acme';

const accessToken = 'abcd.defg.hijk';

const readAll = async (apiKey: string) => {
  try {
    const res = await fetch(`${config.host}${config.version}content/models/author`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
        // 'x-api-key': apiKey,
        'project': project
      },
    })

    return await res.json();
  } catch (error) {
    throw error;
  }  
}

readAll('').then(res => {
  console.log(res);
})

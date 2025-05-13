import { FieldType, detailedFieldTypes } from "./types/index";

export type Model = {
    physical_name: string;
    fields: Field[];
};

export type Field = {
    physical_name: string;
    field_type: FieldType;
};

export const generateType = (model: Model): string => {
    const typeName = capitalizeFirstLetter(model.physical_name);
    const fieldsDefinition = extractFields(model.fields);
    return `type ${typeName} = {\n${fieldsDefinition}\n};`;
};

const extractFields = (fields: Field[]): string => {
    return fields
        .map(field => `  ${field.physical_name}: ${getJsFieldType(field.field_type)};`)
        .join("\n");
};

const capitalizeFirstLetter = (str: string): string => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
};

const getJsFieldType = (fieldType: FieldType): string => {
    return detailedFieldTypes.find(f => f.id === fieldType)!.jsVarType;
};
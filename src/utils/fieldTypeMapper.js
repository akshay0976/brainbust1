/**
 * Map Airtable types -> supported internal types
 * Supported: shortText, longText, singleSelect, multiSelect, attachment
 */

export const toSupportedType = (airtableType) => {
    switch (airtableType) {
        case "singleLineText": return "shortText";
        case "longText": return "longText";
        case "singleSelect": return "singleSelect";
        case "multipleSelects":
        case "multiSelect": return "multiSelect";
        case "attachment": return "attachment";
        default: return null; // unsupported, skip
    }
};

export const toInputType = (internalType) => {
    switch (internalType) {
        case "shortText": return "text";
        case "longText": return "textarea";
        case "attachment": return "file";
        default: return "text";
    }
};

import React, { useMemo, useState } from "react";
import FieldSelector from "../components/FormBuilder/FieldSelector";
import LogicBuilder from "../components/FormBuilder/LogicBuilder";
import FormPreview from "../components/FormBuilder/FormPreview";
import { toSupportedType } from "../utils/fieldTypeMapper";
// import { createForm } from "../api/formApi"; // when backend is ready

/**
 * Simulated Airtable fields pulled from a selected base/table.
 * Only supported types will be allowed in the form.
 */
const airtableFieldsMock = [
    { id: "fld_name", name: "Name", type: "singleLineText" },
    { id: "fld_role", name: "Role", type: "singleSelect", options: ["Engineer", "Designer", "Manager"] },
    { id: "fld_bio", name: "Bio", type: "longText" },
    { id: "fld_portfolio", name: "Portfolio URL", type: "singleLineText" },
    { id: "fld_skills", name: "Skills", type: "multiSelect", options: ["React", "Node", "SQL", "UX"] },
    { id: "fld_cv", name: "Resume", type: "attachment" },
    { id: "fld_skip", name: "Created At", type: "date" } // unsupported by requirement
];

export default function FormBuilderPage() {
    const supportedAirtable = useMemo(
        () => airtableFieldsMock
            .map((f) => ({ ...f, type: toSupportedType(f.type) }))
            .filter((f) => !!f.type),
        []
    );

    const [selectedFields, setSelectedFields] = useState([]); // [{id,label,type,options,required}]
    const [rules, setRules] = useState([]);

    const onToggle = (f) => {
        const exists = selectedFields.find((s) => s.id === f.id);
        if (exists) {
            setSelectedFields((prev) => prev.filter((s) => s.id !== f.id));
            setRules((prev) => prev.filter((r) => r.targetFieldId !== f.id)); // clean rules
        } else {
            setSelectedFields((prev) => [...prev, {
                id: f.id, label: f.name, type: f.type, options: f.options || [], required: false
            }]);
        }
    };

    const onRename = (id, label) => {
        setSelectedFields((prev) => prev.map((s) => s.id === id ? { ...s, label } : s));
    };

    const onToggleRequired = (id) => {
        setSelectedFields((prev) => prev.map((s) => s.id === id ? { ...s, required: !s.required } : s));
    };

    const onAddRule = () => setRules((prev) => [...prev, { targetFieldId: "", dependsOn: "", operator: "=", value: "" }]);
    const onUpdateRule = (idx, rule) => setRules((prev) => prev.map((r, i) => i === idx ? rule : r));
    const onRemoveRule = (idx) => setRules((prev) => prev.filter((_, i) => i !== idx));

    const schema = useMemo(() => ({
        baseId: "base_demo",
        tableId: "tbl_demo",
        fields: selectedFields.map((s) => ({
            id: s.id,
            label: s.label,
            type: s.type,
            options: s.options,
            required: s.required
        })),
        logic: rules
    }), [selectedFields, rules]);

    const handleSave = async () => {
        // const saved = await createForm(schema);
        // alert("Saved! " + saved._id);
        console.log("Saving schema:", schema);
        alert("Schema printed to console. Hook up backend createForm() to persist.");
    };

    return (
        <div className="row" style={{ gridTemplateColumns: "1fr" }}>
            <div className="card">
                <h2 style={{ marginTop: 0 }}>Form Builder</h2>
                <p>Select fields from your Airtable table, rename labels, mark as required, and add visibility rules.</p>
            </div>

            <FieldSelector
                availableFields={supportedAirtable}
                selected={selectedFields}
                onToggle={onToggle}
                onRename={onRename}
            />

            {selectedFields.length > 0 && (
                <div className="card">
                    <h3 style={{ marginTop: 0 }}>Required Fields</h3>
                    <div className="row" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
                        {selectedFields.map((s) => (
                            <label key={s.id} className="label">
                                <input
                                    type="checkbox"
                                    checked={s.required}
                                    onChange={() => onToggleRequired(s.id)}
                                    style={{ marginRight: ".5rem" }}
                                />
                                {s.label}
                            </label>
                        ))}
                    </div>
                </div>
            )}

            <LogicBuilder
                formFields={selectedFields}
                rules={rules}
                onAddRule={onAddRule}
                onUpdateRule={onUpdateRule}
                onRemoveRule={onRemoveRule}
            />

            <FormPreview schema={schema} />

            <div className="toolbar">
                <button className="btn btn-primary" onClick={handleSave}>Save Form</button>
            </div>
        </div>
    );
}

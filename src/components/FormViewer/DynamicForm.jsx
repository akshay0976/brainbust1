import React, { useState } from "react";
import { evaluateConditions } from "../../utils/useConditionalLogic";
import { toInputType } from "../../utils/fieldTypeMapper";

export default function DynamicForm({ schema, onSubmit }) {
    const [answers, setAnswers] = useState({});

    const setValue = (id, value) => setAnswers((prev) => ({ ...prev, [id]: value }));

    const visibleFields = schema.fields.filter((f) =>
        evaluateConditions(f, answers, schema.logic || [])
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(answers);
    };

    return (
        <form className="row" onSubmit={handleSubmit} style={{ gridTemplateColumns: "1fr" }}>
            {visibleFields.map((field) => {
                const inputType = toInputType(field.type);
                const common = {
                    id: field.id,
                    value: answers[field.id] || "",
                    onChange: (e) => setValue(field.id, e.target.value),
                    className: inputType === "textarea" ? "textarea" : "input",
                    placeholder: field.label
                };

                return (
                    <div key={field.id} className="card">
                        <label className="label" htmlFor={field.id}>
                            {field.label} {field.required && <span className="badge">required</span>}
                        </label>

                        {field.type === "singleSelect" && (
                            <select
                                className="select"
                                value={answers[field.id] || ""}
                                onChange={(e) => setValue(field.id, e.target.value)}
                            >
                                <option value="">-- Select --</option>
                                {field.options?.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        )}

                        {field.type === "multiSelect" && (
                            <select
                                className="select"
                                multiple
                                value={answers[field.id] || []}
                                onChange={(e) => {
                                    const vals = Array.from(e.target.selectedOptions).map((o) => o.value);
                                    setValue(field.id, vals);
                                }}
                            >
                                {field.options?.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        )}

                        {["shortText", "longText", "attachment"].includes(field.type) && (
                            inputType === "textarea"
                                ? <textarea {...common} rows={4} />
                                : <input type={inputType} {...common} />
                        )}
                    </div>
                );
            })}

            <div className="toolbar">
                <button className="btn btn-primary" type="submit">Submit</button>
            </div>
        </form>
    );
}

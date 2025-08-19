import React from "react";

/**
 * Very simple rule builder:
 * targetFieldId is hidden unless dependsOn {operator} value matches.
 */
export default function LogicBuilder({ formFields, rules, onAddRule, onUpdateRule, onRemoveRule }) {
    const selectableTargets = formFields.map((f) => ({ id: f.id, label: f.label }));
    const dependsOptions = formFields.map((f) => ({ id: f.id, label: f.label }));

    return (
        <div className="card">
            <div className="toolbar" style={{ justifyContent: "space-between" }}>
                <h3 style={{ marginTop: 0 }}>Conditional Logic</h3>
                <button className="btn btn-ghost" onClick={onAddRule}>+ Add Rule</button>
            </div>
            {rules.length === 0 && <p>No rules yet. Add one to control visibility.</p>}
            <div className="row">
                {rules.map((r, idx) => (
                    <div key={idx} className="card">
                        <div className="row" style={{ gridTemplateColumns: "1fr 1fr 1fr 1fr auto" }}>
                            <div>
                                <label className="label">Show</label>
                                <select
                                    className="select"
                                    value={r.targetFieldId}
                                    onChange={(e) => onUpdateRule(idx, { ...r, targetFieldId: e.target.value })}
                                >
                                    <option value="">-- choose field --</option>
                                    {selectableTargets.map((t) => (
                                        <option key={t.id} value={t.id}>{t.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="label">When</label>
                                <select
                                    className="select"
                                    value={r.dependsOn}
                                    onChange={(e) => onUpdateRule(idx, { ...r, dependsOn: e.target.value })}
                                >
                                    <option value="">-- choose field --</option>
                                    {dependsOptions.map((d) => (
                                        <option key={d.id} value={d.id}>{d.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="label">Operator</label>
                                <select
                                    className="select"
                                    value={r.operator}
                                    onChange={(e) => onUpdateRule(idx, { ...r, operator: e.target.value })}
                                >
                                    <option value="=">=</option>
                                    <option value="!=">!=</option>
                                </select>
                            </div>
                            <div>
                                <label className="label">Value</label>
                                <input
                                    className="input"
                                    value={r.value || ""}
                                    onChange={(e) => onUpdateRule(idx, { ...r, value: e.target.value })}
                                    placeholder="e.g., Engineer"
                                />
                            </div>
                            <div style={{ display: "flex", alignItems: "end" }}>
                                <button className="btn btn-danger" onClick={() => onRemoveRule(idx)}>Remove</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

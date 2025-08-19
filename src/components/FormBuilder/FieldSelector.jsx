import React from "react";

/**
 * FieldSelector shows Airtable table fields (passed as props)
 * and lets user pick which ones should be in the form + rename labels.
 */
export default function FieldSelector({ availableFields, selected, onToggle, onRename }) {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Field Selector</h3>
            <div className="row" style={{ gridTemplateColumns: "1fr" }}>
                {availableFields.map((f) => {
                    const active = !!selected.find((s) => s.id === f.id);
                    const current = selected.find((s) => s.id === f.id) || { label: f.name };
                    return (
                        <div key={f.id} className="row card" style={{ gridTemplateColumns: "1fr 1fr" }}>
                            <div>
                                <label className="label">
                                    <input
                                        type="checkbox"
                                        checked={active}
                                        onChange={() => onToggle(f)}
                                        style={{ marginRight: ".5rem" }}
                                    />
                                    {f.name} <span className="badge" style={{ marginLeft: ".5rem" }}>{f.type}</span>
                                </label>
                            </div>
                            <div>
                                <label className="label">Question Label</label>
                                <input
                                    className="input"
                                    value={current.label || ""}
                                    onChange={(e) => onRename(f.id, e.target.value)}
                                    placeholder="Enter label"
                                    disabled={!active}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

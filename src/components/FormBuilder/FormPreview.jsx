import React from "react";
import DynamicForm from "../FormViewer/DynamicForm";

/**
 * Preview the dynamic form using the same renderer as the public page.
 */
export default function FormPreview({ schema }) {
    return (
        <div className="card">
            <h3 style={{ marginTop: 0 }}>Preview</h3>
            <DynamicForm
                schema={schema}
                onSubmit={(answers) => alert("Preview submit (no save): " + JSON.stringify(answers, null, 2))}
            />
        </div>
    );
}

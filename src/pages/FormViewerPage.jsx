import React from "react";
import { useParams } from "react-router-dom";
import DynamicForm from "../components/FormViewer/DynamicForm";
import { mockFormSchema } from "../api/formApi";
// import { getFormById } from "../api/formApi"; // when backend is ready
// import { submitResponse } from "../api/responseApi"; // real submit

export default function FormViewerPage() {
    const { id } = useParams();
    const schema = mockFormSchema; // replace with getFormById(id)

    const handleSubmit = async (answers) => {
        // await submitResponse(id, answers);
        console.log("Submitting answers for form", id, answers);
        alert("Submitted! Check console for payload.");
    };

    return (
        <div className="card">
            <h2 style={{ marginTop: 0 }}>Form: {schema._id}</h2>
            <DynamicForm schema={schema} onSubmit={handleSubmit} />
        </div>
    );
}

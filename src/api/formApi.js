import axiosClient from "./axiosClient";

// When backend is ready, these will call your API.
// For now, we also export mock helpers.

export const createForm = async (payload) => {
    const { data } = await axiosClient.post("/forms", payload);
    return data; // { _id, ... }
};

export const getForms = async () => {
    const { data } = await axiosClient.get("/forms");
    return data; // [ ... ]
};

export const getFormById = async (id) => {
    const { data } = await axiosClient.get(`/forms/${id}`);
    return data; // { ...schema }
};

// MOCKS for local development (remove once API is live)
export const mockFormSchema = {
    _id: "demo-123",
    baseId: "baseX",
    tableId: "tblY",
    fields: [
        { id: "name", label: "Your Name", type: "shortText", required: true },
        { id: "role", label: "Role", type: "singleSelect", options: ["Engineer", "Designer"], required: true },
        { id: "github", label: "GitHub URL", type: "shortText" },
        { id: "about", label: "About You", type: "longText" }
    ],
    logic: [
        { targetFieldId: "github", dependsOn: "role", operator: "=", value: "Engineer" }
    ]
};

import axiosClient from "./axiosClient";

export const submitResponse = async (formId, answers) => {
    const { data } = await axiosClient.post(`/responses/${formId}`, { answers });
    return data; // { ok: true }
};

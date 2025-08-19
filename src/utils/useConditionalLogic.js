/**
 * Returns true if a field should be visible given answers and rules.
 */
export const evaluateConditions = (field, answers, logicRules) => {
    const rules = (logicRules || []).filter((r) => r.targetFieldId === field.id);
    for (const r of rules) {
        const actual = answers[r.dependsOn];
        if (r.operator === "=" && actual !== r.value) return false;
        if (r.operator === "!=" && actual === r.value) return false;
    }
    return true;
};

import type { Severity } from 'allure-js-commons';

export type SeverityLevel = `${Severity}`;

// Allure's default testing pyramid layers.
export type TestLayer = 'unit' | 'integration' | 'e2e';

export type AllureBehavior = {
    layer?: TestLayer;
    epic?: string;
    feature?: string;
    story?: string;
};

const labelAnnotations = (labels: Record<string, string | undefined>) =>
    Object.entries(labels)
        .filter((entry): entry is [string, string] => entry[1] !== undefined)
        .map(([name, value]) => ({ type: `allure.label.${name}`, description: value }));

// Describe-level labels are inherited by every test in the block.
export const allureBehavior = (behavior: AllureBehavior) => ({
    annotation: labelAnnotations(behavior)
});

export const allureSeverity = (level: SeverityLevel, behavior: AllureBehavior = {}) => ({
    annotation: labelAnnotations({ severity: level, ...behavior })
});

"use strict";
/** @type {import('jest').Config} */
const config = {
    clearMocks: true,
    extensionsToTreatAsEsm: ['.ts'],
    moduleFileExtensions: ['js', 'ts'],
    testMatch: ['**/*.test.ts'],
    transform: {
        '^.+\\.ts$': ['ts-jest', { useESM: true }]
    },
    verbose: true
};

module.exports = config;

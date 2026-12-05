import { suggest } from "../diagnostics/suggestions.js";
export class Environment {
    variables = new Map();
    parent;
    constructor(parent) {
        this.parent = parent;
    }
    set(name, value) {
        this.variables.set(name, value);
    }
    has(name) {
        return this.variables.has(name) ||
            Boolean(this.parent?.has(name));
    }
    get(name) {
        if (this.variables.has(name)) {
            return this.variables.get(name);
        }
        if (this.parent?.has(name)) {
            return this.parent.get(name);
        }
        const correction = suggest(name, Object.keys(this.snapshot()));
        if (correction) {
            throw new Error(`I cannot find '${name}'. Did you mean '${correction}'?`);
        }
        throw new Error(`I cannot find '${name}'. Create it before using it.`);
    }
    snapshot() {
        return {
            ...this.parent?.snapshot(),
            ...Object.fromEntries(this.variables)
        };
    }
}

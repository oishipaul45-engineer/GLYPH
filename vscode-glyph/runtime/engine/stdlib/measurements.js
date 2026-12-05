const units = {
    mm: ["length", 0.001],
    cm: ["length", 0.01],
    m: ["length", 1],
    km: ["length", 1000],
    mg: ["mass", 0.001],
    g: ["mass", 1],
    kg: ["mass", 1000],
    seconds: ["time", 1],
    minutes: ["time", 60],
    hours: ["time", 3600],
    days: ["time", 86400]
};
export function convert(amount, from, to) {
    const source = units[from];
    const target = units[to];
    if (!source || !target ||
        !Array.isArray(source) ||
        !Array.isArray(target)) {
        throw new Error("I don't recognise that measurement unit.");
    }
    if (source[0] !== target[0]) {
        throw new Error("These measurement units are not compatible.");
    }
    return amount * source[1] / target[1];
}
export function formatMoney(amount, currency) {
    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
        style: "currency",
        currency
    }).format(amount);
}

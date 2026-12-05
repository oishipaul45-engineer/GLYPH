function numeric(value, line) {
    const n = Number(value);
    if (!value.trim() || !Number.isFinite(n)) {
        throw new Error(`Line ${line}: Please enter a valid number.`);
    }
    return n;
}
function colorValue(value, line) {
    if (!/^(#[0-9a-f]{3}|#[0-9a-f]{6}|[a-z]+)$/i.test(value)) {
        throw new Error(`Line ${line}: Please use a color name or hex code.`);
    }
    return value;
}
export function runGraphics(source) {
    const scene = {
        width: 800,
        height: 600,
        background: "#F4F1E8",
        shapes: []
    };
    const lines = source
        .replace(/^\uFEFF/, "")
        .split(/\r?\n/);
    let active = null;
    let animation = false;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || line.startsWith("#") || line.startsWith("//")) {
            continue;
        }
        const [command, ...rest] = line.split(/\s+/);
        const value = rest.join(" ");
        const number = i + 1;
        if (!active) {
            if (command === "canvas") {
                const dimensions = /^(\d+)\s+by\s+(\d+)$/.exec(value);
                if (!dimensions) {
                    throw new Error(`Line ${number}: Try canvas 800 by 600.`);
                }
                scene.width = Number(dimensions[1]);
                scene.height = Number(dimensions[2]);
                if (scene.width < 1 || scene.height < 1 ||
                    scene.width > 2000 || scene.height > 2000) {
                    throw new Error("Canvas dimensions must be between 1 and 2000.");
                }
                continue;
            }
            if (command === "background") {
                scene.background = colorValue(value, number);
                continue;
            }
            if (command === "draw") {
                const types = ["circle", "square", "rectangle", "triangle"];
                if (!types.includes(value)) {
                    throw new Error(`Line ${number}: I don't recognize that shape.`);
                }
                active = {
                    type: value,
                    size: 100,
                    width: 150,
                    height: 100,
                    color: "orange",
                    x: scene.width / 2,
                    y: scene.height / 2,
                    rotation: 0,
                    duration: 0,
                    opacity: 1
                };
                animation = false;
                continue;
            }
            if (command === "animate") {
                const shape = [...scene.shapes]
                    .reverse()
                    .find(item => item.type === value);
                if (!shape) {
                    throw new Error(`Line ${number}: Draw ${value} before animating it.`);
                }
                active = shape;
                animation = true;
                continue;
            }
            throw new Error(`Line ${number}: Try draw, animate, canvas or background.`);
        }
        if (command === "end") {
            if (!animation) {
                scene.shapes.push(active);
            }
            active = null;
            animation = false;
            if (scene.shapes.length > 500) {
                throw new Error("Please limit your scene to 500 shapes.");
            }
            continue;
        }
        if (animation && !["rotate", "duration"].includes(command)) {
            throw new Error(`Line ${number}: Animation supports rotate and duration.`);
        }
        switch (command) {
            case "size":
            case "width":
            case "height": {
                const n = numeric(value, number);
                if (n <= 0 || n > 4000) {
                    throw new Error(`Line ${number}: Invalid shape dimension.`);
                }
                active[command] = n;
                break;
            }
            case "color":
                active.color = colorValue(value, number);
                break;
            case "opacity":
                active.opacity = numeric(value, number);
                if (active.opacity < 0 || active.opacity > 1) {
                    throw new Error("Opacity must be between 0 and 1.");
                }
                break;
            case "rotate":
                active.rotation = numeric(value.replace(/\s+degrees$/, ""), number);
                break;
            case "duration":
                active.duration = numeric(value.replace(/\s+seconds?$/, ""), number);
                if (active.duration <= 0 || active.duration > 60) {
                    throw new Error("Duration must be between 0 and 60 seconds.");
                }
                break;
            case "position": {
                if (value === "center") {
                    active.x = scene.width / 2;
                    active.y = scene.height / 2;
                }
                else {
                    const pair = value.split(/\s+/);
                    if (pair.length !== 2) {
                        throw new Error(`Line ${number}: Try position 200 300.`);
                    }
                    active.x = numeric(pair[0], number);
                    active.y = numeric(pair[1], number);
                }
                break;
            }
            default:
                throw new Error(`Line ${number}: Unknown shape property '${command}'.`);
        }
    }
    if (active) {
        throw new Error("Your draw or animate block needs an end.");
    }
    return scene;
}

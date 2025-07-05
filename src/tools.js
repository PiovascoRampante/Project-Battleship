export { cFormCheck };

function cFormCheck(coord) {
    if (
        !Array.isArray(coord) ||
        coord.length !== 2 ||
        typeof coord[0] !== "string" ||
        typeof coord[1] !== "number"
    ) {
        throw new Error(
            "Invalid coors format"
        );
    }
    else if (Array.isArray(coord) ||
        coord.length === 2 ||
        typeof coord[0] === "string" ||
        typeof coord[1] === "number") {
        return true
    }
}

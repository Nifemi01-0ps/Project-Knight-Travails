function knightMoves(start, end) {
    const moves = [
        [2, 1], [1, 2],
        [-1, 2], [-2, 1],
        [-2, -1], [-1, -2],
        [1, -2], [2, -1]
    ];  
    const isValid = ([x, y]) => x >= 0 && x <= 8 && y >= 0 && y <= 8;
    const queue = [[start, [start]]];
    const visited = new Set();
    visited.add(start.toString());
    while (queue.length > 0) {
        const [current, path] = queue.shift();
        if (current[0] === end[0] && current[1] === end[1]) {
            return path;            
        }
        for (let [dx, dy] of moves) {
            const next = [current[0] + dx, current[1] + dy];
            if (isValid(next) && !visited.has(next.toString())) {
                visited.add(next.toString());
                queue.push([next, [...path, next]]);
            }
        }
    }
}
console.log(knightMoves([0, 0], [1, 7]));

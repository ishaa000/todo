
function getMonthGrid(year, month) {
    const firstDayOfMonth = new Date(year, month, 1);
    const offset = firstDayOfMonth.getDay(); // 0 (Sun) to 6 (Sat)

    const startDate = new Date(year, month, 1 - offset);

    const grid = [];
    const cursor = new Date(startDate);
    for (let i = 0; i < 42; i++) {
        grid.push({
            date: new Date(cursor),
            isCurrentMonth: cursor.getMonth() === month,
        });
        cursor.setDate(cursor.getDate() + 1);
    }
    return grid;
}

export {getMonthGrid};
